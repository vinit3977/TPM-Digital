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
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { recentConsignments } from '@/lib/data';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ConsignmentNote } from '@/lib/types';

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
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');

  const filteredConsignments = recentConsignments.filter((consignment) => {
    const term = searchTerm.toLowerCase();
    const matchesTerm =
      consignment.noteNumber.toLowerCase().includes(term) ||
      consignment.consignorName.toLowerCase().includes(term) ||
      consignment.consigneeName.toLowerCase().includes(term) ||
      consignment.vehicleNumber.toLowerCase().includes(term);

    const matchesStatus =
      statusFilter === 'all' || consignment.status.toLowerCase() === statusFilter;

    return matchesTerm && matchesStatus;
  });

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
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredConsignments.map((consignment) => (
              <TableRow key={consignment.id}>
                <TableCell className="font-medium">
                  {consignment.noteNumber}
                </TableCell>
                <TableCell>{consignment.consignorName}</TableCell>
                <TableCell>{consignment.consigneeName}</TableCell>
                <TableCell>{consignment.date}</TableCell>
                <TableCell className="text-right">
                  ₹{consignment.totalAmount.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant={getStatusBadgeVariant(consignment.status)}>
                    {consignment.status}
                  </Badge>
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
                      <DropdownMenuItem>View/Edit</DropdownMenuItem>
                      <DropdownMenuItem>Generate Invoice</DropdownMenuItem>
                      <DropdownMenuItem>Upload POD</DropdownMenuItem>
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
