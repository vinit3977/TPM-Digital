import { Timestamp } from "firebase/firestore";

export type ConsignmentNote = {
  id?: string;
  noteNumber: string;
  date: string;
  vehicleNumber: string;
  consignorName: string;
  consignorAddress: string;
  consignorGstin: string;
  consigneeName: string;
  consigneeAddress: string;
  consigneeGstin: string;
  goodsDescription: string;
  quantity: number;
  weight: number;
  freightCharge: number;
  otherCharges: number;
  status: 'Pending' | 'In-Transit' | 'Delivered' | 'Cancelled';
  podUrl?: string;
  invoiced?: boolean; // To track if the consignment is part of an invoice
  createdAt?: Timestamp;
};

export type Driver = {
    id?: string;
    name: string;
    phone: string;
    licenseNumber: string;
    vehicleNumber: string;
    aadharNumber: string;
    photoUrl?: string;
    createdAt?: Timestamp;
    totalFreight?: number;
    advance?: number;
    paidAmount?: number;
}

export type Invoice = {
  id?: string;
  invoiceNumber: string;
  date: string;
  partyName: string;
  partyAddress: string;
  partyGstin: string;
  totalAmount: number;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  consignmentIds: string[];
  createdAt?: Timestamp;
};
