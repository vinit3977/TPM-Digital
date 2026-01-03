'use client';
import React from 'react';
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
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useCollection } from '@/firebase';
import { collection, orderBy, query } from 'firebase/firestore';
import type { Driver } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DriverAccountingPage() {
  const { data: drivers, loading } = useCollection<Driver>(
    (db) => query(collection(db, 'drivers'), orderBy('createdAt', 'desc')),
    { dependencies: [] }
  );

  return (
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
              <TableHead className="text-right">Total Freight</TableHead>
              <TableHead className="text-right">Advance</TableHead>
              <TableHead className="text-right">Commission</TableHead>
              <TableHead className="text-right">Balance Payable</TableHead>
              <TableHead className="text-right">Paid Amount</TableHead>
              <TableHead>Payment Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading &&
              Array.from({ length: 3 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </TableCell>
                   <TableCell className="text-right">
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-24" />
                  </TableCell>
                </TableRow>
              ))}
            {drivers?.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell className="font-medium">
                   <Link href={`/drivers/${driver.id}`} className="hover:underline text-primary">
                    {driver.name}
                  </Link>
                </TableCell>
                <TableCell>{driver.vehicleNumber}</TableCell>
                <TableCell className="text-right">
                  ₹{/* {driver.totalFreight.toLocaleString('en-IN')} */}0
                </TableCell>
                <TableCell className="text-right">
                  ₹{/* {driver.advance.toLocaleString('en-IN')} */}0
                </TableCell>
                <TableCell className="text-right">
                  -
                </TableCell>
                <TableCell className="text-right text-red-600 font-semibold">
                  ₹{/* {driver.balancePayable.toLocaleString('en-IN')} */}0
                </TableCell>
                <TableCell className="text-right text-green-600 font-semibold">
                  ₹{/* {driver.paidAmount.toLocaleString('en-IN')} */}0
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <Progress value={0} className="h-2" />
                    <span className="text-xs text-muted-foreground">
                      0% paid
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
