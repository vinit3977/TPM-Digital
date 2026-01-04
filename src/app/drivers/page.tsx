'use client';
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlusCircle, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useCollection, useFirestore } from '@/firebase';
import { collection, orderBy, query, doc, updateDoc } from 'firebase/firestore';
import type { Driver } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function DriverAccountingPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const { data: drivers, loading } = useCollection<Driver>(
    (db) => query(collection(db, 'drivers'), orderBy('createdAt', 'desc')),
    { dependencies: [] }
  );

  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenPaymentDialog = (driver: Driver) => {
    setSelectedDriver(driver);
    setPaymentAmount(0);
    setIsPaymentDialogOpen(true);
  };

  const handleSavePayment = async () => {
    if (!db || !selectedDriver || paymentAmount <= 0) return;

    setIsSaving(true);
    try {
      const driverRef = doc(db, 'drivers', selectedDriver.id!);
      const currentPaidAmount = selectedDriver.paidAmount || 0;
      const newPaidAmount = currentPaidAmount + paymentAmount;

      await updateDoc(driverRef, {
        paidAmount: newPaidAmount,
      });

      toast({
        title: 'Payment Updated',
        description: `₹${paymentAmount.toLocaleString('en-IN')} paid to ${selectedDriver.name}.`,
      });
      setIsPaymentDialogOpen(false);
    } catch (error) {
      console.error('Error updating payment:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not update the payment.',
      });
    } finally {
      setIsSaving(false);
    }
  };
  
  const calculateBalance = (driver: Driver) => {
    const totalFreight = driver.totalFreight || 0;
    const advance = driver.advance || 0;
    // Assuming 10% commission for simplicity
    const commission = totalFreight * 0.1;
    return totalFreight - advance - commission;
  }
  
  const getPaymentStatus = (driver: Driver) => {
    const balance = calculateBalance(driver);
    const paid = driver.paidAmount || 0;
    if (balance <= 0) return { percent: 100, text: 'Fully Paid'};
    const percent = Math.min(Math.round((paid / balance) * 100), 100);
    return { percent, text: `${percent}% paid` };
  }


  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Driver Accounting</CardTitle>
            <CardDescription>
              Overview of freight, advances, and balances for each driver.
            </CardDescription>
          </div>
          <Link href="/drivers/new" passHref>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Driver
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Driver</TableHead>
                <TableHead>Vehicle #</TableHead>
                <TableHead className="text-right">Balance Payable</TableHead>
                <TableHead className="text-right">Paid Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading &&
                Array.from({ length: 3 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={6}>
                      <Skeleton className="h-8 w-full" />
                    </TableCell>
                  </TableRow>
                ))}
              {drivers?.map((driver) => {
                const balance = calculateBalance(driver);
                const paid = driver.paidAmount || 0;
                const paymentStatus = getPaymentStatus(driver);

                return (
                  <TableRow key={driver.id}>
                    <TableCell className="font-medium">
                      <Link
                        href={`/drivers/${driver.id}`}
                        className="hover:underline text-primary"
                      >
                        {driver.name}
                      </Link>
                    </TableCell>
                    <TableCell>{driver.vehicleNumber}</TableCell>
                    <TableCell className="text-right text-red-600 font-semibold">
                      ₹{(balance - paid).toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell className="text-right text-green-600 font-semibold">
                      ₹{paid.toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 w-24">
                        <Progress value={paymentStatus.percent} className="h-2" />
                        <span className="text-xs text-muted-foreground">
                          {paymentStatus.text}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button variant="outline" size="sm" onClick={() => handleOpenPaymentDialog(driver)}>
                           <Wallet className="mr-2 h-4 w-4" />
                           Update Payment
                       </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Payment Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Update Payment for {selectedDriver?.name}</DialogTitle>
            <DialogDescription>
              Enter the amount paid to the driver. This will be added to their paid total.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="payment-amount" className="text-right">
                Amount
              </Label>
              <Input
                id="payment-amount"
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(Number(e.target.value))}
                className="col-span-3"
                placeholder="₹"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)} disabled={isSaving}>Cancel</Button>
            <Button onClick={handleSavePayment} disabled={isSaving || paymentAmount <= 0}>
                {isSaving ? "Saving..." : "Save Payment"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
