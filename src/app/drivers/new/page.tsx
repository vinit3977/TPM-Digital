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
import { useFirestore } from '@/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { uploadImage } from '@/lib/actions';

export default function NewDriverPage() {
  const router = useRouter();
  const db = useFirestore();
  const { toast } = useToast();
  const [driver, setDriver] = useState<Omit<Driver, 'id'>>({
    name: '',
    phone: '',
    licenseNumber: '',
    vehicleNumber: '',
    aadharNumber: '',
    photoUrl: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setDriver((prev) => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
    }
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
      let photoUrl = driver.photoUrl || '';

      if (photoFile) {
        const formData = new FormData();
        formData.append('file', photoFile);
        const result = await uploadImage(formData);
        if (result.url) {
          photoUrl = result.url;
        } else {
          throw new Error(result.error || 'Photo upload failed');
        }
      }

      const driversCollection = collection(db, 'drivers');
      await addDoc(driversCollection, {
        ...driver,
        photoUrl,
        createdAt: serverTimestamp(),
      });

      toast({
        title: 'Driver Created',
        description: `Driver ${driver.name} has been added.`,
      });
      router.push('/drivers');
    } catch (error: any) {
      console.error('Error adding driver:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message || 'There was a problem with your request.',
      });
    } finally {
      setIsSaving(false);
    }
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
                disabled={isSaving}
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
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Driving License</Label>
              <Input
                id="licenseNumber"
                placeholder="e.g., MH1420110012345"
                value={driver.licenseNumber}
                onChange={handleChange}
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle Number</Label>
              <Input
                id="vehicleNumber"
                placeholder="e.g., MH12AB1234"
                value={driver.vehicleNumber}
                onChange={handleChange}
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aadharNumber">Aadhar Card Number</Label>
              <Input
                id="aadharNumber"
                placeholder="e.g., 1234 5678 9012"
                value={driver.aadharNumber}
                onChange={handleChange}
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-upload">Upload Photograph</Label>
              <Input id="photo-upload" type="file" className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" onChange={handleFileChange} disabled={isSaving} />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Link href="/drivers" passHref>
            <Button variant="outline" disabled={isSaving}>Cancel</Button>
          </Link>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" /> 
            {isSaving ? 'Saving...' : 'Save Driver'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
