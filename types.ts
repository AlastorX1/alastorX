
export type Role = 'admin' | 'seller' | 'viewer';
export type ProductStatus = 'Draft' | 'Active' | 'Review' | 'Archived';

export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  role: Role;
  timestamp: string;
  details?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  category: string;
  imageUrl: string;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  supplier: string;
  status: ProductStatus;
  logs: ActivityLog[];
  createdBy: string;
  estimatedDelivery: string; // Nouveau champ
}

export interface InventoryItem extends Product {
  listedPrice: number;
  dateAdded: string;
  totalSales: number;
}
