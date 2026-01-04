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
import { Separator } from '@/components/ui/separator';
import { FileUp, Save } from 'lucide-react';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import React, { useState } from 'react';
import type { ConsignmentNote } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';


export default function NewConsignmentPage() {
  const router = useRouter();
  const db = useFirestore();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [consignment, setConsignment] = useState<Partial<ConsignmentNote>>({
    noteNumber: '',
    date: new Date().toISOString().split('T')[0],
    vehicleNumber: '',
    consignorName: '',
    consignorAddress: '',
    consignorGstin: '',
    consigneeName: '',
    consigneeAddress: '',
    consigneeGstin: '',
    goodsDescription: '',
    quantity: 0,
    weight: 0,
    freightCharge: 0,
    otherCharges: 0,
    status: 'Pending',
    invoiced: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setConsignment((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (value: 'Pending' | 'In-Transit' | 'Delivered' | 'Cancelled') => {
    setConsignment((prev) => ({ ...prev, status: value }));
  };
  
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setConsignment((prev) => ({ ...prev, [id]: Number(value) }));
  };


  const handleSave = async () => {
    if (!db) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Firestore is not initialized.',
        });
        return;
    }

    setIsSaving(true);

    try {
        const consignmentsCollection = collection(db, 'consignments');
        await addDoc(consignmentsCollection, {
            ...consignment,
            createdAt: serverTimestamp(),
        });
        toast({
            title: 'Consignment Created',
            description: `Consignment Note ${consignment.noteNumber} has been created.`,
        });
        router.push('/consignments');
    } catch (error) {
        console.error("Error creating consignment:", error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'Could not save the consignment.',
        });
    } finally {
        setIsSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create Consignment Note</CardTitle>
          <CardDescription>
            Fill in the details below to create a new consignment note.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Section: Basic Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Basic Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="noteNumber">C.N. Number</Label>
                <Input id="noteNumber" placeholder="e.g., TPM-00127" value={consignment.noteNumber} onChange={handleChange} disabled={isSaving} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" value={consignment.date} onChange={handleChange} disabled={isSaving} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleNumber">Vehicle Number</Label>
                <Input id="vehicleNumber" placeholder="e.g., MH12AB1234" value={consignment.vehicleNumber} onChange={handleChange} disabled={isSaving} />
              </div>
            </div>
          </div>
          <Separator />
          {/* Section: Party Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Party Details</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4 rounded-lg border p-4">
                <h4 className="font-medium">Consignor (From)</h4>
                <div className="space-y-2">
                  <Label htmlFor="consignorName">Name</Label>
                  <Input id="consignorName" placeholder="Consignor Name" value={consignment.consignorName} onChange={handleChange} disabled={isSaving}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignorAddress">Address</Label>
                  <Input id="consignorAddress" placeholder="Address" value={consignment.consignorAddress} onChange={handleChange} disabled={isSaving}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignorGstin">GSTIN</Label>
                  <Input id="consignorGstin" placeholder="GSTIN" value={consignment.consignorGstin} onChange={handleChange} disabled={isSaving}/>
                </div>
              </div>
              <div className="space-y-4 rounded-lg border p-4">
                <h4 className="font-medium">Consignee (To)</h4>
                <div className="space-y-2">
                  <Label htmlFor="consigneeName">Name</Label>
                  <Input id="consigneeName" placeholder="Consignee Name" value={consignment.consigneeName} onChange={handleChange} disabled={isSaving}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consigneeAddress">Address</Label>
                  <Input id="consigneeAddress" placeholder="Address" value={consignment.consigneeAddress} onChange={handleChange} disabled={isSaving}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consigneeGstin">GSTIN</Label>
                  <Input id="consigneeGstin" placeholder="GSTIN" value={consignment.consigneeGstin} onChange={handleChange} disabled={isSaving}/>
                </div>
              </div>
            </div>
          </div>
          <Separator />
          {/* Section: Goods Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Goods & Charges</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="goodsDescription">Goods Description</Label>
                <Input id="goodsDescription" placeholder="e.g., Steel Beams" value={consignment.goodsDescription} onChange={handleChange} disabled={isSaving}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="e.g., 10" value={consignment.quantity} onChange={handleNumberChange} disabled={isSaving}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" placeholder="e.g., 5000" value={consignment.weight} onChange={handleNumberChange} disabled={isSaving}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="freightCharge">Freight Charge</Label>
                <Input id="freightCharge" type="number" placeholder="₹" value={consignment.freightCharge} onChange={handleNumberChange} disabled={isSaving}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherCharges">Other Charges</Label>
                <Input id="otherCharges" type="number" placeholder="₹" value={consignment.otherCharges} onChange={handleNumberChange} disabled={isSaving}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select onValueChange={handleSelectChange} value={consignment.status} disabled={isSaving}>
                    <SelectTrigger id="status">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="In-Transit">In-Transit</SelectItem>
                        <SelectItem value="Delivered">Delivered</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="pod-upload">Upload POD</Label>
                <Button variant="outline" asChild className="w-full" disabled={isSaving}>
                  <label className="cursor-pointer">
                    <FileUp className="mr-2 h-4 w-4" />
                    Choose File
                    <Input id="pod-upload" type="file" className="sr-only" />
                  </label>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Link href="/consignments" passHref>
            <Button variant="outline" disabled={isSaving}>Cancel</Button>
          </Link>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" /> {isSaving ? 'Saving...' : 'Save Consignment'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
