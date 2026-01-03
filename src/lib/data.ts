import type { ConsignmentNote, Driver, DriverAccount } from '@/lib/types';

export const recentConsignments: ConsignmentNote[] = [
  {
    id: '1',
    noteNumber: 'TPM-00123',
    date: '2024-07-20',
    vehicleNumber: 'MH12AB1234',
    consignorName: 'ABC Steel Corp',
    consignorAddress: '123 Industrial Area, Pune',
    consignorGstin: '27AABCU9567R1Z5',
    consigneeName: 'XYZ Fabricators',
    consigneeAddress: '456 MIDC, Mumbai',
    consigneeGstin: '27AXYZU9567R1Z5',
    goodsDescription: 'Steel Beams',
    quantity: 10,
    weight: 5000,
    freightCharge: 15000,
    otherCharges: 500,
    serviceTax: 2790,
    totalAmount: 18290,
    status: 'Delivered',
    driverId: 'd1',
    partyId: 'p1',
  },
  {
    id: '2',
    noteNumber: 'TPM-00124',
    date: '2024-07-21',
    vehicleNumber: 'KA05CD5678',
    consignorName: 'Sunrise Pharma',
    consignorAddress: '789 Biotech Park, Bangalore',
    consignorGstin: '29ASUNP9567R1Z5',
    consigneeName: 'City Medicals',
    consigneeAddress: '321 Health St, Chennai',
    consigneeGstin: '33ACITY9567R1Z5',
    goodsDescription: 'Medical Supplies',
    quantity: 100,
    weight: 800,
    freightCharge: 22000,
    otherCharges: 1000,
    serviceTax: 4140,
    totalAmount: 27140,
    status: 'In-Transit',
    driverId: 'd2',
    partyId: 'p2',
  },
  {
    id: '3',
    noteNumber: 'TPM-00125',
    date: '2024-07-22',
    vehicleNumber: 'DL08EF9012',
    consignorName: 'Global Electronics',
    consignorAddress: 'Plot 5, Noida',
    consignorGstin: '09AGLOB9567R1Z5',
    consigneeName: 'Tech Hub',
    consigneeAddress: 'Sec 18, Gurgaon',
    consigneeGstin: '06ATECH9567R1Z5',
    goodsDescription: 'Laptops',
    quantity: 50,
    weight: 250,
    freightCharge: 8000,
    otherCharges: 200,
    serviceTax: 1476,
    totalAmount: 9676,
    status: 'Pending',
    driverId: 'd3',
    partyId: 'p3',
  },
  {
    id: '4',
    noteNumber: 'TPM-00126',
    date: '2024-07-22',
    vehicleNumber: 'MH12AB1234',
    consignorName: 'XYZ Fabricators',
    consignorAddress: '456 MIDC, Mumbai',
    consignorGstin: '27AXYZU9567R1Z5',
    consigneeName: 'ABC Steel Corp',
    consigneeAddress: '123 Industrial Area, Pune',
    consigneeGstin: '27AABCU9567R1Z5',
    goodsDescription: 'Scrap Metal',
    quantity: 1,
    weight: 3000,
    freightCharge: 12000,
    otherCharges: 0,
    serviceTax: 2160,
    totalAmount: 14160,
    status: 'Delivered',
    driverId: 'd1',
    partyId: 'p1',
  },
];

const initialDrivers: Driver[] = [
    {
        id: 'd1',
        name: 'Ramesh Kumar',
        phone: '9876543210',
        licenseNumber: 'MH1420110012345',
        vehicleNumber: 'MH12AB1234',
        aadharNumber: '1234 5678 9012',
    },
    {
        id: 'd2',
        name: 'Suresh Singh',
        phone: '9876543211',
        licenseNumber: 'KA0320100012345',
        vehicleNumber: 'KA05CD5678',
        aadharNumber: '2345 6789 0123',
    },
    {
        id: 'd3',
        name: 'Anil Yadav',
        phone: '9876543212',
        licenseNumber: 'DL0420120012345',
        vehicleNumber: 'DL08EF9012',
        aadharNumber: '3456 7890 1234',
    },
];

const initialDriverAccounts: DriverAccount[] = [
    {
        driverId: 'd1',
        driverName: 'Ramesh Kumar',
        vehicleNumber: 'MH12AB1234',
        totalFreight: 55000,
        advance: 20000,
        commission: 5500,
        extraCharges: 1500,
        balancePayable: 28000,
        paidAmount: 25000,
    },
    {
        driverId: 'd2',
        driverName: 'Suresh Singh',
        vehicleNumber: 'KA05CD5678',
        totalFreight: 72000,
        advance: 30000,
        commission: 7200,
        extraCharges: 500,
        balancePayable: 34300,
        paidAmount: 34300,
    },
    {
        driverId: 'd3',
        driverName: 'Anil Yadav',
        vehicleNumber: 'DL08EF9012',
        totalFreight: 41000,
        advance: 15000,
        commission: 4100,
        extraCharges: 0,
        balancePayable: 21900,
        paidAmount: 10000,
    },
];

// In-memory store
class DataStore {
  private drivers: Driver[];
  private driverAccounts: DriverAccount[];

  constructor() {
    this.drivers = [...initialDrivers];
    this.driverAccounts = [...initialDriverAccounts];
  }

  getDrivers(): Driver[] {
    return this.drivers;
  }
  
  getDriverAccounts(): DriverAccount[] {
      return this.driverAccounts;
  }

  addDriver(driver: Omit<Driver, 'id'>): Driver {
    const newDriver: Driver = {
      ...driver,
      id: `d${Math.random()}`,
    };
    this.drivers.push(newDriver);
    
    // Also create a corresponding driver account
    const newAccount: DriverAccount = {
      driverId: newDriver.id,
      driverName: newDriver.name,
      vehicleNumber: newDriver.vehicleNumber,
      totalFreight: 0,
      advance: 0,
      commission: 0,
      extraCharges: 0,
      balancePayable: 0,
      paidAmount: 0,
    };
    this.driverAccounts.push(newAccount);

    return newDriver;
  }
}

export const dataStore = new DataStore();
