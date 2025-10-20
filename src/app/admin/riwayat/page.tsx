import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { books, loans, students } from "@/lib/data";
import { Calendar, Search } from "lucide-react";

const statusColors: { [key: string]: string } = {
  'Dipinjam': 'bg-accent text-accent-foreground',
  'Dikembalikan': 'bg-secondary text-secondary-foreground',
  'Menunggu Persetujuan': 'bg-yellow-300 text-yellow-900',
};

export default function LoanHistoryPage() {
  const getStudentName = (studentId: string) => students.find(s => s.id === studentId)?.name || 'N/A';
  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Riwayat Peminjaman</h1>
        <p className="text-muted-foreground">Lacak semua transaksi peminjaman buku.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Cari nama siswa atau judul buku..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Calendar className="h-4 w-4" />
          <span>Filter Tanggal</span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Judul Buku</TableHead>
              <TableHead>Tgl. Pinjam</TableHead>
              <TableHead>Tgl. Kembali</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loans.map(loan => (
              <TableRow key={loan.id}>
                <TableCell className="font-medium">{getStudentName(loan.studentId)}</TableCell>
                <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                <TableCell>
                  {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString('id-ID') : '-'}
                </TableCell>
                <TableCell>
                  <Badge className={`border-0 ${statusColors[loan.status]}`}>{loan.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
