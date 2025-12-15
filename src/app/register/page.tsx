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
    freight: '15,000',
    advance: '5,000',
    balance: '10,000',
  },
  {
    date: '2024-07-22',
    vehicle: 'KA05CD5678',
    driver: 'Suresh Singh',
    from: 'Bangalore',
    to: 'Chennai',
    goods: 'Medical Supplies',
    freight: '22,000',
    advance: '10,000',
    balance: '12,000',
  },
  {
    date: '2024-07-22',
    vehicle: 'DL08EF9012',
    driver: 'Anil Yadav',
    from: 'Noida',
    to: 'Gurgaon',
    goods: 'Laptops',
    freight: '8,000',
    advance: '2,000',
    balance: '6,000',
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
                <TableCell className="text-right">₹{row.freight}</TableCell>
                <TableCell className="text-right">₹{row.advance}</TableCell>
                <TableCell className="text-right">₹{row.balance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
