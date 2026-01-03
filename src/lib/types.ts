import { Timestamp } from "firebase/firestore";

export type ConsignmentNote = {
  id: string;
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
  serviceTax: number;
  totalAmount: number;
  status: 'Pending' | 'In-Transit' | 'Delivered' | 'Cancelled';
  podUrl?: string;
  driverId: string;
  partyId: string;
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
}

export type DriverAccount = {
  driverId: string;
  driverName: string;
  vehicleNumber: string;
  totalFreight: number;
  advance: number;
  commission: number;
  extraCharges: number;
  balancePayable: number;
  paidAmount: number;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  date: string;
  partyName: string;
  totalAmount: number;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  consignments: Pick<ConsignmentNote, 'noteNumber' | 'date' | 'totalAmount'>[];
};
