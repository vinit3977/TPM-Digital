'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  ArrowDown,
  ArrowUp,
  Package,
  FileText,
  Truck,
  Users,
} from 'lucide-react';
import { useSearch } from '@/hooks/use-search';
import { useCollection } from '@/firebase';
import { collection, limit, orderBy, query } from 'firebase/firestore';
import type { ConsignmentNote } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const stats = [
  {
    title: 'Total Revenue',
    value: '₹12,34,567',
    change: '+2.5%',
    changeType: 'increase',
    icon: <FileText className="size-6 text-muted-foreground" />,
  },
  {
    title: 'Consignments',
    value: '452',
    change: '+10.1%',
    changeType: 'increase',
    icon: <Package className="size-6 text-muted-foreground" />,
  },
  {
    title: 'Vehicles on Road',
    value: '32',
    change: '-1.2%',
    changeType: 'decrease',
    icon: <Truck className="size-6 text-muted-foreground" />,
  },
  {
    title: 'Active Parties',
    value: '57',
    change: '+5',
    changeType: 'increase',
    icon: <Users className="size-6 text-muted-foreground" />,
  },
];

const getStatusBadgeVariant = (
  status: 'Delivered' | 'In-Transit' | 'Pending' | 'Cancelled'
) => {
  switch (status) {
    case 'Delivered':
      return 'default';
    case 'In-Transit':
      return 'secondary';
    case 'Pending':
      return 'destructive';
    default:
      return 'outline';
  }
};

export default function Dashboard() {
  const { searchTerm } = useSearch();
  const { data: recentConsignments, loading } = useCollection<ConsignmentNote>(
      (db) => query(collection(db, 'consignments'), orderBy('createdAt', 'desc'), limit(10)),
      { dependencies: [] }
  );

  const filteredConsignments = recentConsignments?.filter(
    (consignment) =>
      consignment.consigneeName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      consignment.consignorName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      consignment.vehicleNumber
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      consignment.noteNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const calculateTotalAmount = (consignment: ConsignmentNote) => {
    const freight = consignment.freightCharge || 0;
    const other = consignment.otherCharges || 0;
    const serviceTax = (freight + other) * 0.18; // Example tax
    return freight + other + serviceTax;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stat.changeType === 'increase' ? (
                  <ArrowUp className="size-3 text-green-500" />
                ) : (
                  <ArrowDown className="size-3 text-red-500" />
                )}
                <span
                  className={
                    stat.changeType === 'increase'
                      ? 'text-green-500'
                      : 'text-red-500'
                  }
                >
                  {stat.change}
                </span>{' '}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Consignment Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Consignment #</TableHead>
                <TableHead>Party</TableHead>
                <TableHead>Vehicle #</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                    <TableCell colSpan={6}><Skeleton className="h-8 w-full" /></TableCell>
                </TableRow>
              ))}
              {filteredConsignments?.map((consignment) => (
                <TableRow key={consignment.id}>
                  <TableCell className="font-medium">
                    {consignment.noteNumber}
                  </TableCell>
                  <TableCell>{consignment.consigneeName}</TableCell>
                  <TableCell>{consignment.vehicleNumber}</TableCell>
                  <TableCell>{consignment.date}</TableCell>
                  <TableCell className="text-right">
                    ₹{calculateTotalAmount(consignment).toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getStatusBadgeVariant(consignment.status)}>
                      {consignment.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
