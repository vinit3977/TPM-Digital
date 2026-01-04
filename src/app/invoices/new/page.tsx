'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
import { Save } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import type { ConsignmentNote, Invoice } from '@/lib/types';
import { collection, query, where, writeBatch, serverTimestamp, addDoc, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function GenerateInvoicePage() {
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  // Invoice details
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);

  // Party selection
  const [selectedPartyName, setSelectedPartyName] = useState<string | null>(null);
  const [selectedConsignments, setSelectedConsignments] = useState<string[]>([]);

  // Data fetching
  const { data: allConsignments } = useCollection<ConsignmentNote>((db) => 
      query(collection(db, 'consignments'), where('invoiced', '!=', true), where('status', '==', 'Delivered'))
  );

  const partyOptions = useMemo(() => {
    if (!allConsignments) return [];
    const parties = allConsignments.map(c => ({
      name: c.consigneeName,
      address: c.consigneeAddress,
      gstin: c.consigneeGstin
    }));
    // Unique parties by name
    return parties.filter((party, index, self) =>
      index === self.findIndex((p) => p.name === party.name)
    );
  }, [allConsignments]);

  const unpaidConsignments = useMemo(() => {
    if (!selectedPartyName || !allConsignments) return [];
    return allConsignments.filter(c => c.consigneeName === selectedPartyName);
  }, [selectedPartyName, allConsignments]);
  
  const calculateTotalAmount = (consignment: ConsignmentNote) => {
    const freight = consignment.freightCharge || 0;
    const other = consignment.otherCharges || 0;
    const serviceTax = (freight + other) * 0.18; // Example tax
    return freight + other + serviceTax;
  };

  const invoiceTotal = useMemo(() => {
    return unpaidConsignments
      .filter(c => selectedConsignments.includes(c.id!))
      .reduce((total, c) => total + calculateTotalAmount(c), 0);
  }, [selectedConsignments, unpaidConsignments]);

  const handleSelectAll = (checked: boolean | 'indeterminate') => {
    if (checked) {
      setSelectedConsignments(unpaidConsignments.map(c => c.id!));
    } else {
      setSelectedConsignments([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedConsignments(prev => [...prev, id]);
    } else {
      setSelectedConsignments(prev => prev.filter(cid => cid !== id));
    }
  };
  
  const handleGenerateInvoice = async () => {
    if (!db || !selectedPartyName || selectedConsignments.length === 0 || !invoiceNumber || !invoiceDate) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please select a party, at least one consignment, and provide an invoice number and date.'
        });
        return;
    }
    setIsSaving(true);
    
    try {
        const partyDetails = partyOptions.find(p => p.name === selectedPartyName);
        if (!partyDetails) throw new Error("Party details not found");

        const batch = writeBatch(db);

        // 1. Create new invoice document
        const invoiceCollectionRef = collection(db, 'invoices');
        const newInvoiceRef = doc(invoiceCollectionRef); // Create a new doc with a generated ID
        const invoiceData: Omit<Invoice, 'id'> = {
            invoiceNumber,
            date: invoiceDate,
            partyName: partyDetails.name,
            partyAddress: partyDetails.address,
            partyGstin: partyDetails.gstin,
            totalAmount: invoiceTotal,
            status: 'Unpaid',
            consignmentIds: selectedConsignments,
            createdAt: serverTimestamp(),
        };
        batch.set(newInvoiceRef, invoiceData);

        // 2. Update `invoiced` flag on all included consignments
        selectedConsignments.forEach(id => {
            const consignmentRef = doc(db, 'consignments', id);
            batch.update(consignmentRef, { invoiced: true });
        });

        await batch.commit();

        toast({
            title: 'Invoice Generated',
            description: `Invoice ${invoiceNumber} has been successfully created.`,
        });
        router.push('/invoices');

    } catch (error) {
        console.error("Error generating invoice:", error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'Could not generate the invoice.',
        });
    } finally {
        setIsSaving(false);
    }
  }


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
              <Select onValueChange={setSelectedPartyName} value={selectedPartyName || ''}>
                <SelectTrigger id="party-select">
                  <SelectValue placeholder="Select a party" />
                </SelectTrigger>
                <SelectContent>
                    {partyOptions.map(party => (
                        <SelectItem key={party.name} value={party.name}>{party.name}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 w-full sm:w-1/4">
                <Label htmlFor="invoice-date">Invoice Date</Label>
                <Input id="invoice-date" type="date" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} />
            </div>
             <div className="space-y-2 w-full sm:w-1/4">
                <Label htmlFor="invoice-number">Invoice #</Label>
                <Input id="invoice-number" placeholder="e.g. INV-004" value={invoiceNumber} onChange={e => setInvoiceNumber(e.target.value)} />
            </div>
          </div>
          
          <Separator />

            {selectedPartyName && (
                 <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Unpaid Consignments (Status: Delivered)</h3>
                    <div className="rounded-md border">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[50px] text-center">
                                <Checkbox 
                                  onCheckedChange={handleSelectAll}
                                  checked={unpaidConsignments.length > 0 && selectedConsignments.length === unpaidConsignments.length}
                                  aria-label="Select all rows"
                                />
                            </TableHead>
                            <TableHead>C.N. #</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Goods</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {unpaidConsignments.map((consignment) => (
                                <TableRow key={consignment.id}>
                                <TableCell className="text-center">
                                    <Checkbox 
                                      onCheckedChange={(checked) => handleSelectRow(consignment.id!, !!checked)}
                                      checked={selectedConsignments.includes(consignment.id!)}
                                      aria-label={`Select row ${consignment.noteNumber}`}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">{consignment.noteNumber}</TableCell>
                                <TableCell>{consignment.date}</TableCell>
                                <TableCell>{consignment.goodsDescription}</TableCell>
                                <TableCell className="text-right">₹{calculateTotalAmount(consignment).toLocaleString('en-IN')}</TableCell>
                                </TableRow>
                            ))}
                             {unpaidConsignments.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                                        No delivered, un-invoiced consignments found for this party.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                        </Table>
                    </div>
                    <div className="flex justify-end pt-4">
                        <div className="text-right">
                            <p className="text-muted-foreground">Total Invoice Amount</p>
                            <p className="text-2xl font-bold">₹{invoiceTotal.toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                 </div>
            )}
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Link href="/invoices" passHref>
            <Button variant="outline" disabled={isSaving}>Cancel</Button>
          </Link>
          <Button onClick={handleGenerateInvoice} disabled={!selectedPartyName || selectedConsignments.length === 0 || isSaving}>
            <Save className="mr-2 h-4 w-4" /> {isSaving ? "Saving..." : "Generate & Save Invoice"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
