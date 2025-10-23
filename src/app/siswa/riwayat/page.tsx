'use client';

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
import { books, students } from "@/lib/data";
import { useLibrary } from "@/context/library-context";
import { addDays, format, isValid } from 'date-fns';
import { id as indonesiaLocale } from 'date-fns/locale';

const statusColors: { [key: string]: string } = {
  'Dipinjam': 'bg-blue-200 text-blue-800',
  'Dikembalikan': 'bg-green-200 text-green-800',
  'Menunggu Persetujuan': 'bg-yellow-200 text-yellow-800',
  'Ditolak': 'bg-red-200 text-red-800',
};

export default function StudentActivityPage() {
  // Mocking as the first student
  const currentStudentId = students[0].id;
  const { loans } = useLibrary();

  // Filter loans for the current student and sort by the most recent borrow date
  const myLoans = loans
    .filter(loan => loan.studentId === currentStudentId)
    .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime());

  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';

  const getExpectedReturnDate = (borrowDate: string) => {
    const date = new Date(borrowDate);
    if (!isValid(date)) return '-';
    const expectedReturnDate = addDays(date, 10);
    return format(expectedReturnDate, 'dd MMM yyyy', { locale: indonesiaLocale });
  };
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    if (!isValid(date)) return '-';
    return format(date, 'dd MMM yyyy', { locale: indonesiaLocale });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Aktivitas</h1>
        <p className="text-muted-foreground">Daftar buku yang pernah dan sedang kamu pinjam.</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul Buku</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tanggal Pinjam</TableHead>
              <TableHead>Tgl Kembali Seharusnya</TableHead>
              <TableHead>Tanggal Selesai</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myLoans.length > 0 ? (
              myLoans.map(loan => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium">{getBookTitle(loan.bookId)}</TableCell>
                  <TableCell>
                    <Badge className={`border-0 ${statusColors[loan.status]}`}>{loan.status}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(loan.borrowDate)}</TableCell>
                  <TableCell>{getExpectedReturnDate(loan.borrowDate)}</TableCell>
                  <TableCell>{formatDate(loan.returnDate)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24">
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
