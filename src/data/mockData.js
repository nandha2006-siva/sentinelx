export const statsData = [
  {
    id: 'complaints',
    label: 'Total Complaints',
    value: '2,847',
    change: '+12.4%',
    trend: 'up',
    icon: 'FileText',
  },
  {
    id: 'networks',
    label: 'Networks Found',
    value: '143',
    change: '+5.2%',
    trend: 'up',
    icon: 'Network',
  },
  {
    id: 'riskScore',
    label: 'Risk Score',
    value: '87.3',
    change: '-2.1%',
    trend: 'down',
    icon: 'ShieldAlert',
  },
  {
    id: 'investigations',
    label: 'Active Investigations',
    value: '34',
    change: '+8.7%',
    trend: 'up',
    icon: 'Search',
  },
];

export const complaintsData = [
  { id: 'CMP-8821', type: 'Financial Fraud', location: 'Mumbai', severity: 'Critical', status: 'Under Review', time: '2m ago' },
  { id: 'CMP-8820', type: 'Identity Theft', location: 'Delhi', severity: 'High', status: 'Assigned', time: '8m ago' },
  { id: 'CMP-8819', type: 'Cyber Extortion', location: 'Bangalore', severity: 'Critical', status: 'Escalated', time: '15m ago' },
  { id: 'CMP-8818', type: 'Network Fraud', location: 'Chennai', severity: 'Medium', status: 'Pending', time: '22m ago' },
  { id: 'CMP-8817', type: 'Data Breach', location: 'Pune', severity: 'High', status: 'Under Review', time: '31m ago' },
  { id: 'CMP-8816', type: 'Phishing Attack', location: 'Hyderabad', severity: 'Medium', status: 'Assigned', time: '45m ago' },
];

export const aiSummary = {
  accuracy: 94.7,
  casesAnalyzed: 284,
  patternsDetected: 17,
  predictions: [
    { label: 'Financial fraud cluster detected in western corridor', confidence: 92 },
    { label: 'Linked network activity across 3 states identified', confidence: 87 },
    { label: 'New phishing campaign targeting banking sector', confidence: 95 },
    { label: 'Coordinated identity theft ring — 12 suspects', confidence: 78 },
  ],
};

export const threatData = {
  level: 'HIGH',
  score: 78,
  indicators: [
    { label: 'Fraud Activity', value: 85 },
    { label: 'Network Threats', value: 72 },
    { label: 'Data Exposure', value: 64 },
    { label: 'Insider Risk', value: 41 },
  ],
};

export const recentAlerts = [
  { id: 1, message: 'New fraud cluster detected in Zone 4', time: '1m ago', type: 'critical' },
  { id: 2, message: 'AI flagged 3 new suspicious accounts', time: '5m ago', type: 'warning' },
  { id: 3, message: 'Automated report generated for CMP-8819', time: '12m ago', type: 'info' },
  { id: 4, message: 'Network analysis complete — 143 nodes', time: '20m ago', type: 'success' },
  { id: 5, message: 'Investigation threshold breached — Zone 7', time: '28m ago', type: 'critical' },
];

export const activityChartData = [
  { time: '00:00', complaints: 12, resolved: 8 },
  { time: '04:00', complaints: 5, resolved: 4 },
  { time: '08:00', complaints: 28, resolved: 18 },
  { time: '12:00', complaints: 42, resolved: 30 },
  { time: '16:00', complaints: 35, resolved: 25 },
  { time: '20:00', complaints: 22, resolved: 15 },
  { time: '24:00', complaints: 18, resolved: 12 },
];

export const systemModules = [
  { name: 'CORE ENGINE', status: 'ONLINE', uptime: '99.8%' },
  { name: 'NEURAL NET', status: 'ONLINE', uptime: '99.2%' },
  { name: 'DATA SYNC', status: 'ONLINE', uptime: '98.9%' },
  { name: 'THREAT DB', status: 'ONLINE', uptime: '100%' },
  { name: 'COMMS LINK', status: 'DEGRADED', uptime: '94.1%' },
];
