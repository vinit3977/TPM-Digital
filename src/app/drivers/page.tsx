'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { driverAccounts as initialDriverAccounts } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import type { DriverAccount } from '@/lib/types';

export default function DriverAccountingPage() {
  const [driverAccounts, setDriverAccounts] = React.useState<DriverAccount[]>(initialDriverAccounts);

  React.useEffect(() => {
    const newDriver = sessionStorage.getItem('newDriver');
    if (newDriver) {
      const driver = JSON.parse(newDriver);
      // A full implementation would calculate these values.
      // For now, we'll add the driver with some default accounting values.
      const newAccount: DriverAccount = {
        driverId: `d${Math.random()}`,
        driverName: driver.name,
        vehicleNumber: driver.vehicleNumber,
        totalFreight: 0,
        advance: 0,
        commission: 0,
        extraCharges: 0,
        balancePayable: 0,
        paidAmount: 0,
      };
      setDriverAccounts(prev => [...prev, newAccount]);
      sessionStorage.removeItem('newDriver');
    }
  }, []);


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
            {driverAccounts.map((account) => (
              <TableRow key={account.driverId}>
                <TableCell className="font-medium">{account.driverName}</TableCell>
                <TableCell>{account.vehicleNumber}</TableCell>
                <TableCell className="text-right">
                  ₹{account.totalFreight.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right">
                  ₹{account.advance.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right">
                  ₹{account.commission.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right text-red-600 font-semibold">
                  ₹{account.balancePayable.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right text-green-600 font-semibold">
                  ₹{account.paidAmount.toLocaleString('en-IN')}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <Progress value={account.balancePayable > 0 ? (account.paidAmount / account.balancePayable) * 100 : 100} className="h-2" />
                    <span className="text-xs text-muted-foreground">
                        {account.balancePayable > 0 ? Math.round((account.paidAmount / account.balancePayable) * 100) : 100}% paid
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
