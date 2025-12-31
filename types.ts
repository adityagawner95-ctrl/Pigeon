
export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  GLOBE = 'GLOBE',
  NEGOTIATOR = 'NEGOTIATOR',
  RAG_SYSTEM = 'RAG_SYSTEM'
}

export interface RawMaterial {
  name: string;
  quantity: number; // percentage
  status: 'Critical' | 'Healthy' | 'Warning';
  nextShipment: string;
}

export interface ExpenseRecord {
  id: string;
  category: string;
  amount: number;
  date: string;
  vendor: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
