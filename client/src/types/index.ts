export interface Project {
  id: string;
  projectName: string;
  clientName: string;
  clientPhone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Quotation {
  id: string;
  projectId: string;
  quotationNumber: string;
  quotationDate: string;
  totalAmount: number;
  materialCost: number;
  laborCost: number;
  managementFee: number;
  profitRate: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface QuotationItem {
  id: string;
  quotationId: string;
  waterproofingType: string;
  area: number;
  unitPrice: number;
  subtotal: number;
  laborCost: number;
  notes?: string;
}

export interface PriceConfig {
  id: string;
  waterproofingType: string;
  materialUnitPrice: number;
  laborUnitPrice: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}