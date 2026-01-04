'use client';
import React from 'react';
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ConsignmentNote } from '@/lib/types';
import { useCollection } from '@/firebase';
import { collection, query, orderBy, where, Query } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';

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

export default function ConsignmentsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');

  const { data: consignments, loading } = useCollection<ConsignmentNote>(
    (db) => {
        let q: Query = query(collection(db, 'consignments'), orderBy('createdAt', 'desc'));
        if (statusFilter !== 'all') {
            q = query(q, where('status', '==', statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)));
        }
        return q;
    },
    { dependencies: [statusFilter] }
  );
  
  const filteredConsignments = consignments?.filter((consignment) => {
    const term = searchTerm.toLowerCase();
    if (!term) return true;
    return (
      consignment.noteNumber.toLowerCase().includes(term) ||
      consignment.consignorName.toLowerCase().includes(term) ||
      consignment.consigneeName.toLowerCase().includes(term) ||
      consignment.vehicleNumber.toLowerCase().includes(term)
    );
  });

  const calculateTotalAmount = (consignment: ConsignmentNote) => {
    const freight = consignment.freightCharge || 0;
    const other = consignment.otherCharges || 0;
    const serviceTax = (freight + other) * 0.18; // Example tax
    return freight + other + serviceTax;
  }

  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <CardTitle>Consignment Notes</CardTitle>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Input
            placeholder="Filter by vehicle, party..."
            className="w-full md:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select
            value={statusFilter}
            onValueChange={setStatusFilter}
          >
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-transit">In-Transit</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Link href="/consignments/new" passHref>
            <Button className="w-full md:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Consignment
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Consignment #</TableHead>
              <TableHead>Consignor</TableHead>
              <TableHead>Consignee</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">POD</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={8}>
                    <Skeleton className="h-8 w-full" />
                  </TableCell>
                </TableRow>
              ))}
            {filteredConsignments?.map((consignment) => (
              <TableRow key={consignment.id}>
                <TableCell className="font-medium">
                  {consignment.noteNumber}
                </TableCell>
                <TableCell>{consignment.consignorName}</TableCell>
                <TableCell>{consignment.consigneeName}</TableCell>
                <TableCell>{consignment.date}</TableCell>
                <TableCell className="text-right">
                  ₹{calculateTotalAmount(consignment).toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant={getStatusBadgeVariant(consignment.status)}>
                    {consignment.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                    {consignment.podUrl ? (
                        <Button variant="outline" size="sm" asChild>
                            <a href={consignment.podUrl} target="_blank" rel="noopener noreferrer">
                                View <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                        </Button>
                    ) : (
                        <Badge variant="secondary">N/A</Badge>
                    )}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/consignments/${consignment.id}`)}>
                        View/Edit
                      </DropdownMenuItem>
                       {consignment.podUrl ? (
                         <DropdownMenuItem asChild>
                           <a href={consignment.podUrl} target="_blank" rel="noopener noreferrer">View POD</a>
                         </DropdownMenuItem>
                       ) : (
                         <DropdownMenuItem onClick={() => router.push(`/consignments/${consignment.id}`)}>
                           Upload POD
                         </DropdownMenuItem>
                       )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
