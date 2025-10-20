import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { books, loans, students } from "@/lib/data";

const statusColors: { [key: string]: string } = {
  'Dipinjam': 'bg-accent text-accent-foreground',
  'Dikembalikan': 'bg-secondary text-secondary-foreground',
  'Menunggu Persetujuan': 'bg-yellow-300 text-yellow-900',
};

export default function StudentHistoryPage() {
  // Mocking as the first student
  const currentStudentId = students[0].id;
  const myLoans = loans.filter(loan => loan.studentId === currentStudentId);

  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Riwayat Peminjaman Saya</h1>
        <p className="text-muted-foreground">Daftar buku yang pernah dan sedang kamu pinjam.</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul Buku</TableHead>
              <TableHead>Tgl. Pinjam</TableHead>
              <TableHead>Tgl. Kembali</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myLoans.length > 0 ? (
              myLoans.map(loan => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium">{getBookTitle(loan.bookId)}</TableCell>
                  <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell>
                    {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString('id-ID') : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge className={`border-0 ${statusColors[loan.status]}`}>{loan.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24">
                  Kamu belum pernah meminjam buku.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
