export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  timestamp: string;
  riskLevel: 'low' | 'medium' | 'high';
  flagged: boolean;
  location: string;
  category: string;
}

export interface Alert {
  id: string;
  type: 'fraud' | 'login' | 'transaction' | 'system';
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  read: boolean;
}

export interface UserProfile {
  name: string;
  accountId: string;
  balance: number;
  riskScore: number;
  lastLogin: string;
  location: string;
  phone: string;
}

export const mockUser: UserProfile = {
  name: 'Rajesh Kumar',
  accountId: 'RDB-2024-0847',
  balance: 45230.50,
  riskScore: 18,
  lastLogin: '2026-03-31T14:22:00',
  location: 'Mandya, Karnataka',
  phone: '+91 98XXX XXXXX',
};

export const mockTransactions: Transaction[] = [
  { id: 'TXN001', type: 'debit', amount: 500, description: 'Fertilizer Purchase - AgriMart', timestamp: '2026-03-31T16:30:00', riskLevel: 'low', flagged: false, location: 'Mandya', category: 'Agriculture' },
  { id: 'TXN002', type: 'credit', amount: 12000, description: 'Crop Sale Payment', timestamp: '2026-03-31T12:15:00', riskLevel: 'low', flagged: false, location: 'Mandya', category: 'Income' },
  { id: 'TXN003', type: 'debit', amount: 8500, description: 'Unknown Transfer - Lagos', timestamp: '2026-03-30T23:45:00', riskLevel: 'high', flagged: true, location: 'Lagos, Nigeria', category: 'Transfer' },
  { id: 'TXN004', type: 'debit', amount: 250, description: 'Mobile Recharge', timestamp: '2026-03-30T10:00:00', riskLevel: 'low', flagged: false, location: 'Mandya', category: 'Utilities' },
  { id: 'TXN005', type: 'debit', amount: 15000, description: 'Bulk Transfer - New Account', timestamp: '2026-03-29T02:30:00', riskLevel: 'high', flagged: true, location: 'Delhi', category: 'Transfer' },
  { id: 'TXN006', type: 'credit', amount: 5000, description: 'Government Subsidy', timestamp: '2026-03-29T09:00:00', riskLevel: 'low', flagged: false, location: 'Mandya', category: 'Subsidy' },
  { id: 'TXN007', type: 'debit', amount: 1200, description: 'Seed Purchase - KrishiStore', timestamp: '2026-03-28T14:20:00', riskLevel: 'low', flagged: false, location: 'Mandya', category: 'Agriculture' },
  { id: 'TXN008', type: 'debit', amount: 3200, description: 'ATM Withdrawal', timestamp: '2026-03-28T22:10:00', riskLevel: 'medium', flagged: false, location: 'Bengaluru', category: 'Withdrawal' },
];

export const mockAlerts: Alert[] = [
  { id: 'ALT001', type: 'fraud', message: 'Suspicious transaction detected: ₹8,500 to Lagos, Nigeria', severity: 'critical', timestamp: '2026-03-30T23:45:00', read: false },
  { id: 'ALT002', type: 'fraud', message: 'Unusual bulk transfer: ₹15,000 at 2:30 AM to new account', severity: 'high', timestamp: '2026-03-29T02:30:00', read: false },
  { id: 'ALT003', type: 'login', message: 'Login attempt from unrecognized device in Bengaluru', severity: 'medium', timestamp: '2026-03-28T20:00:00', read: true },
  { id: 'ALT004', type: 'system', message: 'Security scan completed — no malware detected', severity: 'low', timestamp: '2026-03-28T06:00:00', read: true },
  { id: 'ALT005', type: 'transaction', message: 'Large withdrawal outside usual hours', severity: 'medium', timestamp: '2026-03-28T22:10:00', read: true },
];

export const riskFactors = [
  { label: 'Transaction Anomaly', score: 35, max: 100 },
  { label: 'Location Deviation', score: 60, max: 100 },
  { label: 'Time Pattern', score: 15, max: 100 },
  { label: 'Device Trust', score: 85, max: 100 },
  { label: 'Network Security', score: 70, max: 100 },
];

export const weeklyActivity = [
  { day: 'Mon', transactions: 3, risk: 10 },
  { day: 'Tue', transactions: 5, risk: 15 },
  { day: 'Wed', transactions: 2, risk: 8 },
  { day: 'Thu', transactions: 7, risk: 45 },
  { day: 'Fri', transactions: 4, risk: 20 },
  { day: 'Sat', transactions: 1, risk: 5 },
  { day: 'Sun', transactions: 2, risk: 60 },
];
