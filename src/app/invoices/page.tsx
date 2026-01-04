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
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Invoice } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const getStatusBadgeVariant = (status: 'Paid' | 'Unpaid' | 'Overdue') => {
  switch (status) {
    case 'Paid':
      return 'default';
    case 'Unpaid':
      return 'destructive';
    case 'Overdue':
      return 'destructive';
    default:
      return 'outline';
  }
};

export default function InvoicesPage() {
  const { data: invoices, loading } = useCollection<Invoice>(
    (db) => query(collection(db, 'invoices'), orderBy('createdAt', 'desc')),
    { dependencies: [] }
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Invoices</CardTitle>
        <Link href="/invoices/new" passHref>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Generate Invoice
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Party Name</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={5}><Skeleton className="h-8 w-full" /></TableCell>
              </TableRow>
            ))}
            {invoices?.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">
                  {invoice.invoiceNumber}
                </TableCell>
                <TableCell>{invoice.partyName}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell className="text-right">₹{invoice.totalAmount.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-center">
                  <Badge variant={getStatusBadgeVariant(invoice.status)}>
                    {invoice.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
