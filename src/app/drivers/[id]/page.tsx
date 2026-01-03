'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useDoc } from '@/firebase';
import type { Driver } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Phone, FileText, Fingerprint, Truck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DriverProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const { data: driver, loading } = useDoc<Driver>(
    (db) => doc(db, 'drivers', id),
    { dependencies: [id] }
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-4">
        <Link href="/drivers">
          <Button variant="outline"> &larr; Back to Drivers</Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            {loading ? (
              <Skeleton className="h-24 w-24 rounded-full" />
            ) : (
              <Avatar className="h-24 w-24">
                <AvatarImage src={driver?.photoUrl} alt={driver?.name} />
                <AvatarFallback>
                  {driver?.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
            )}
            <div className="space-y-1">
              <CardTitle className="text-3xl">
                {loading ? <Skeleton className="h-8 w-48" /> : driver?.name}
              </CardTitle>
              <CardDescription>
                Driver Profile &amp; Documents
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : driver ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="flex items-center gap-4 p-3 rounded-md border">
                <Phone className="w-6 h-6 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Phone Number</p>
                  <p className="font-semibold">{driver.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-md border">
                <Truck className="w-6 h-6 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Vehicle Number</p>
                  <p className="font-semibold">{driver.vehicleNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-md border">
                <FileText className="w-6 h-6 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Driving License</p>
                  <p className="font-semibold">{driver.licenseNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-md border">
                <Fingerprint className="w-6 h-6 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Aadhar Number</p>
                  <p className="font-semibold">{driver.aadharNumber}</p>
                </div>
              </div>
            </div>
          ) : (
             <p className="text-center text-muted-foreground">Driver not found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
