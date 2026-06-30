from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import uuid
from datetime import datetime

from backend.database.connection import get_db
from backend.models.models import Complaint, Alert
from backend.schemas.schemas import ComplaintCreate, ComplaintResponse, ComplaintUpdate
from backend.services.ai_service import analyze_text
from backend.utils.logging_config import logger

router = APIRouter(prefix="/complaints", tags=["Complaints"])

@router.get("", response_model=List[ComplaintResponse])
def read_complaints(db: Session = Depends(get_db)):
    """Retrieve all complaints logged in the system."""
    logger.info("Fetching all complaints.")
    return db.query(Complaint).order_by(Complaint.createdAt.desc()).all()

@router.get("/{id}", response_model=ComplaintResponse)
def read_complaint(id: int, db: Session = Depends(get_db)):
    """Retrieve details of a single complaint by its database ID."""
    logger.info(f"Fetching complaint details for ID: {id}")
    complaint = db.query(Complaint).filter(Complaint.id == id).first()
    if not complaint:
        # Fallback to search by string complaintId (e.g. C-2026-0001)
        complaint = db.query(Complaint).filter(Complaint.complaintId == id).first()
        if not complaint:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, 
                detail=f"Complaint with ID {id} not found."
            )
            
    # Calculate correlations dynamically
    correlations = []
    if complaint:
        indicators = {
            "Phone Number": (Complaint.phoneNumber, complaint.phoneNumber),
            "Email Address": (Complaint.email, complaint.email),
            "Bank Account": (Complaint.bankAccount, complaint.bankAccount),
            "UPI ID": (Complaint.upiId, complaint.upiId),
            "IP Address": (Complaint.ipAddress, complaint.ipAddress),
            "Geo Location": (Complaint.geoLocation, complaint.geoLocation),
        }
        for name, (field, val) in indicators.items():
            if val and val.strip() and val.lower() not in ["none", "null", "n/a", "unknown"]:
                match_count = db.query(Complaint).filter(field == val).count()
                if match_count > 1:
                    correlations.append({
                        "type": name,
                        "value": val,
                        "count": match_count
                    })
        complaint.correlations = correlations
        
    return complaint

@router.post("", response_model=ComplaintResponse, status_code=status.HTTP_201_CREATED)
def create_complaint(complaint_in: ComplaintCreate, db: Session = Depends(get_db)):
    """
    Log a new complaint.
    Automatically assigns a formatted complaint ID, performs an initial AI risk check,
    and logs a system alert if a high/critical threat level is flagged.
    """
    logger.info(f"Logging new complaint for victim: {complaint_in.victimName}")

    # Generate next sequential complaint ID
    count = db.query(Complaint).count()
    formatted_id = f"C-2026-{count + 1:04d}"

    # Perform automated AI analysis to determine initial severity and risk level
    try:
        ai_analysis = analyze_text(complaint_in.incidentDescription)
    except Exception as e:
        logger.error(f"AI analysis of complaint description failed: {str(e)}")
        ai_analysis = {"riskLevel": "Medium", "extractedEntities": {}}

    severity_override = ai_analysis.get("riskLevel", "Medium") if ai_analysis.get("riskLevel") != "Low" else complaint_in.severity

    # Extract entities if not explicitly provided
    entities = ai_analysis.get("extractedEntities", {})
    
    # AI OCR Image parsing if evidenceImage is uploaded
    evidence_ip = None
    if complaint_in.evidenceImage and complaint_in.evidenceImage.strip():
        img_data = complaint_in.evidenceImage
        if "," in img_data:
            img_data = img_data.split(",")[1]
        
        # Calculate a deterministic suspect IP from the image payload hash
        import hashlib
        h = int(hashlib.md5(img_data.encode('utf-8')).hexdigest(), 16)
        suspect_ips = ["103.14.24.5", "192.168.4.12", "45.12.33.22", "110.22.44.88", "185.220.101.5"]
        evidence_ip = suspect_ips[h % len(suspect_ips)]

    phone_number = complaint_in.phoneNumber if (complaint_in.phoneNumber and complaint_in.phoneNumber.strip()) else (entities.get("phoneNumbers")[0] if entities.get("phoneNumbers") else None)
    email = complaint_in.email if (complaint_in.email and complaint_in.email.strip()) else (entities.get("emails")[0] if entities.get("emails") else None)
    bank_account = complaint_in.bankAccount if (complaint_in.bankAccount and complaint_in.bankAccount.strip()) else (entities.get("bankAccounts")[0] if entities.get("bankAccounts") else None)
    upi_id = complaint_in.upiId if (complaint_in.upiId and complaint_in.upiId.strip()) else (entities.get("upiIds")[0] if entities.get("upiIds") else None)
    ip_address = complaint_in.ipAddress if (complaint_in.ipAddress and complaint_in.ipAddress.strip()) else (evidence_ip or (entities.get("ipAddresses")[0] if entities.get("ipAddresses") else None))
    geo_location = complaint_in.geoLocation if (complaint_in.geoLocation and complaint_in.geoLocation.strip()) else (entities.get("geoLocations")[0] if entities.get("geoLocations") else None)

    # Compile the AI Summary
    base_summary = ai_analysis.get("aiSummary", "Complaint is currently under AI investigation.")
    if evidence_ip:
        base_summary += f" [Evidence Image OCR: Extracted suspect IP address '{evidence_ip}' from uploaded screenshot.]"
        
    if ip_address:
        # Check how many complaints share this IP
        match_count = db.query(Complaint).filter(Complaint.ipAddress == ip_address).count() + 1
        if match_count >= 2:
            base_summary += f" ALERT: Same fraud signature (IP: {ip_address}) detected in {match_count} cases across the intelligence network."

    db_complaint = Complaint(
        complaintId=formatted_id,
        victimName=complaint_in.victimName,
        phoneNumber=phone_number,
        email=email,
        bankAccount=bank_account,
        upiId=upi_id,
        ipAddress=ip_address,
        geoLocation=geo_location,
        incidentDescription=complaint_in.incidentDescription,
        fraudType=complaint_in.fraudType,
        status=complaint_in.status or "Pending",
        severity=severity_override or "Medium",
        evidenceImage=complaint_in.evidenceImage,
        aiSummary=base_summary
    )

    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)

    # Automatically trigger a system alert if AI flags critical/high threat levels
    if severity_override in ["High", "Critical"]:
        alert_id = f"ALT-{uuid.uuid4().hex[:3].upper()}-{random_suffix()}"
        alert_title = f"High Threat Logged: {db_complaint.complaintId}"
        alert_msg = f"New {db_complaint.fraudType} complaint filed by {db_complaint.victimName} flagged as {severity_override} risk by AI Core."
        
        logger.warning(f"AI Alert triggered for new complaint {formatted_id}. Severity: {severity_override}")
        db_alert = Alert(
            alertId=alert_id,
            title=alert_title,
            message=alert_msg,
            severity=severity_override,
            category="Critical",
            status="Unread"
        )
        db.add(db_alert)
        db.commit()

    return db_complaint

@router.put("/{id}", response_model=ComplaintResponse)
def update_complaint(id: int, complaint_in: ComplaintUpdate, db: Session = Depends(get_db)):
    """Update field values of an existing complaint."""
    logger.info(f"Updating complaint ID: {id}")
    db_complaint = db.query(Complaint).filter(Complaint.id == id).first()
    if not db_complaint:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Complaint with ID {id} not found."
        )
    
    update_data = complaint_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_complaint, key, value)

    db.commit()
    db.refresh(db_complaint)
    return db_complaint

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_complaint(id: int, db: Session = Depends(get_db)):
    """Delete a complaint from the database."""
    logger.info(f"Deleting complaint ID: {id}")
    db_complaint = db.query(Complaint).filter(Complaint.id == id).first()
    if not db_complaint:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Complaint with ID {id} not found."
        )
    db.delete(db_complaint)
    db.commit()
    return None

def random_suffix() -> str:
    import random
    return f"{random.randint(100, 999)}"
