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
import { FileUp, Save } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';
import type { Driver } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function NewDriverPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [driver, setDriver] = useState<Partial<Driver>>({
    name: '',
    phone: '',
    licenseNumber: '',
    vehicleNumber: '',
    aadharNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setDriver((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    // In a real app, you'd save this to a database.
    // We'll use sessionStorage to pass the new driver to the list page.
    sessionStorage.setItem('newDriver', JSON.stringify(driver));
    toast({
      title: 'Driver Created',
      description: `Driver ${driver.name} has been added.`,
    });
    router.push('/drivers');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Add New Driver</CardTitle>
          <CardDescription>
            Fill in the details below to add a new driver.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Driver Name</Label>
              <Input
                id="name"
                placeholder="e.g., Ramesh Kumar"
                value={driver.name}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="e.g., 9876543210"
                value={driver.phone}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Driving License</Label>
              <Input
                id="licenseNumber"
                placeholder="e.g., MH1420110012345"
                value={driver.licenseNumber}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle Number</Label>
              <Input
                id="vehicleNumber"
                placeholder="e.g., MH12AB1234"
                value={driver.vehicleNumber}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aadharNumber">Aadhar Card Number</Label>
              <Input
                id="aadharNumber"
                placeholder="e.g., 1234 5678 9012"
                value={driver.aadharNumber}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-upload">Upload Photograph</Label>
              <Button variant="outline" asChild className="w-full">
                <label className="cursor-pointer">
                  <FileUp className="mr-2 h-4 w-4" />
                  Choose File
                  <Input id="photo-upload" type="file" className="sr-only" />
                </label>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Link href="/drivers" passHref>
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" /> Save Driver
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
