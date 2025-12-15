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

export default function NewConsignmentPage() {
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
                <Label htmlFor="cn-number">C.N. Number</Label>
                <Input id="cn-number" placeholder="e.g., TPM-00127" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicle-number">Vehicle Number</Label>
                <Input id="vehicle-number" placeholder="e.g., MH12AB1234" />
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
                  <Label htmlFor="consignor-name">Name</Label>
                  <Input id="consignor-name" placeholder="Consignor Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignor-address">Address</Label>
                  <Input id="consignor-address" placeholder="Address" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignor-gstin">GSTIN</Label>
                  <Input id="consignor-gstin" placeholder="GSTIN" />
                </div>
              </div>
              <div className="space-y-4 rounded-lg border p-4">
                <h4 className="font-medium">Consignee (To)</h4>
                <div className="space-y-2">
                  <Label htmlFor="consignee-name">Name</Label>
                  <Input id="consignee-name" placeholder="Consignee Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignee-address">Address</Label>
                  <Input id="consignee-address" placeholder="Address" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consignee-gstin">GSTIN</Label>
                  <Input id="consignee-gstin" placeholder="GSTIN" />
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
                <Label htmlFor="goods-desc">Goods Description</Label>
                <Input id="goods-desc" placeholder="e.g., Steel Beams" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="e.g., 10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" placeholder="e.g., 5000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="freight">Freight Charge</Label>
                <Input id="freight" type="number" placeholder="₹" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="other-charges">Other Charges</Label>
                <Input id="other-charges" type="number" placeholder="₹" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select>
                    <SelectTrigger id="status">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="in-transit">In-Transit</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="pod-upload">Upload POD</Label>
                <Button variant="outline" asChild className="w-full">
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
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button>
            <Save className="mr-2 h-4 w-4" /> Save Consignment
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
