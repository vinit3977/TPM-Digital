'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { recentConsignments } from '@/lib/data';
import { Save } from 'lucide-react';
import React from 'react';

const unpaidConsignments = recentConsignments.filter(
  (c) => c.status !== 'Cancelled'
);

export default function GenerateInvoicePage() {
    const [selectedParty, setSelectedParty] = React.useState('');

    const partyConsignments = unpaidConsignments.filter(c => c.partyId === selectedParty);

    const partyOptions = Array.from(new Set(unpaidConsignments.map(c => ({ id: c.partyId, name: c.consigneeName }))))
        .filter((value, index, self) => self.findIndex(t => t.id === value.id) === index);


  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Generate New Invoice</CardTitle>
          <CardDescription>
            Select a party and the consignments to include in the invoice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="space-y-2 w-full sm:w-1/2">
              <Label htmlFor="party-select">Select Party</Label>
              <Select onValueChange={setSelectedParty}>
                <SelectTrigger id="party-select">
                  <SelectValue placeholder="Select a party" />
                </SelectTrigger>
                <SelectContent>
                    {partyOptions.map(party => (
                        <SelectItem key={party.id} value={party.id}>{party.name}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 w-full sm:w-1/4">
                <Label htmlFor="invoice-date">Invoice Date</Label>
                <Input id="invoice-date" type="date" />
            </div>
             <div className="space-y-2 w-full sm:w-1/4">
                <Label htmlFor="invoice-number">Invoice #</Label>
                <Input id="invoice-number" placeholder="e.g. INV-004" />
            </div>
          </div>
          
          <Separator />

            {selectedParty && (
                 <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Unpaid Consignments</h3>
                    <div className="rounded-md border">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[50px] text-center"><Checkbox /></TableHead>
                            <TableHead>C.N. #</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Goods</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {partyConsignments.map((consignment) => (
                                <TableRow key={consignment.id}>
                                <TableCell className="text-center"><Checkbox/></TableCell>
                                <TableCell className="font-medium">{consignment.noteNumber}</TableCell>
                                <TableCell>{consignment.date}</TableCell>
                                <TableCell>{consignment.goodsDescription}</TableCell>
                                <TableCell className="text-right">₹{consignment.totalAmount.toLocaleString('en-IN')}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </div>
                 </div>
            )}
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Link href="/invoices" passHref>
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button disabled={!selectedParty}>
            <Save className="mr-2 h-4 w-4" /> Generate & Save Invoice
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
