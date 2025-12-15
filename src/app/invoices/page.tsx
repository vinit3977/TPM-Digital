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
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

const invoices = [
  {
    invoiceNumber: 'INV-001',
    partyName: 'XYZ Fabricators',
    date: '2024-07-21',
    amount: 18290.00,
    status: 'Paid',
  },
  {
    invoiceNumber: 'INV-002',
    partyName: 'City Medicals',
    date: '2024-07-23',
    amount: 27140.00,
    status: 'Unpaid',
  },
  {
    invoiceNumber: 'INV-003',
    partyName: 'ABC Steel Corp',
    date: '2024-07-23',
    amount: 14160.00,
    status: 'Paid',
  },
];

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
            {invoices.map((invoice) => (
              <TableRow key={invoice.invoiceNumber}>
                <TableCell className="font-medium">
                  {invoice.invoiceNumber}
                </TableCell>
                <TableCell>{invoice.partyName}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell className="text-right">₹{invoice.amount.toLocaleString('en-IN')}</TableCell>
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
