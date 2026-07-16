export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  notes?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContractItem {
  id: string;
  contractId: string;
  machineName: string;
  procedure: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface Contract {
  id: string;
  customerId: string;
  contractNumber: string;
  startDate: string;
  endDate: string;
  status: string;
  renewedFromContractId?: string;
  subtotal: number;
  gstPercentage: number;
  gstAmount: number;
  grandTotal: number;
  notes?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  customer?: Customer;
  items?: ContractItem[];
}