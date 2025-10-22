import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { books, loans, students } from "@/lib/data";
import { Calendar, Search, Info } from "lucide-react";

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
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loans.map(loan => (
              <TableRow key={loan.id}>
                <TableCell className="font-medium">{getStudentName(loan.studentId)}</TableCell>
                <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                <TableCell>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Badge className={`cursor-pointer border-0 ${statusColors[loan.status]}`}>
                        <span className="mr-1.5">{loan.status}</span>
                        <Info className="h-3 w-3" />
                      </Badge>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto text-sm">
                      <div className="grid gap-2">
                        <div className="font-medium">Detail Peminjaman</div>
                        <div>
                          <strong>Tgl. Pinjam:</strong> {new Date(loan.borrowDate).toLocaleDateString('id-ID')}
                        </div>
                        <div>
                          <strong>Tgl. Kembali:</strong> {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString('id-ID') : 'Belum dikembalikan'}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
