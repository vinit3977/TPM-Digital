'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const registerData = [
  {
    date: '2024-07-22',
    vehicle: 'MH12AB1234',
    driver: 'Ramesh Kumar',
    from: 'Pune',
    to: 'Mumbai',
    goods: 'Steel Beams',
    freight: 15000,
    advance: 5000,
    balance: 10000,
  },
  {
    date: '2024-07-22',
    vehicle: 'KA05CD5678',
    driver: 'Suresh Singh',
    from: 'Bangalore',
    to: 'Chennai',
    goods: 'Medical Supplies',
    freight: 22000,
    advance: 10000,
    balance: 12000,
  },
  {
    date: '2024-07-22',
    vehicle: 'DL08EF9012',
    driver: 'Anil Yadav',
    from: 'Noida',
    to: 'Gurgaon',
    goods: 'Laptops',
    freight: 8000,
    advance: 2000,
    balance: 6000,
  },
];

export default function DailyRegisterPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Transport Register</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Vehicle #</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Goods</TableHead>
              <TableHead className="text-right">Freight</TableHead>
              <TableHead className="text-right">Advance</TableHead>
              <TableHead className="text-right">Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registerData.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.date}</TableCell>
                <TableCell className="font-medium">{row.vehicle}</TableCell>
                <TableCell>{row.driver}</TableCell>
                <TableCell>{row.from}</TableCell>
                <TableCell>{row.to}</TableCell>
                <TableCell>{row.goods}</TableCell>
                <TableCell className="text-right">₹{row.freight.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-right">₹{row.advance.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-right">₹{row.balance.toLocaleString('en-IN')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
