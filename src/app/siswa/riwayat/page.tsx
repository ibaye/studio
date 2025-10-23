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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { books, students } from "@/lib/data";
import { useLibrary } from "@/context/library-context";
import { format } from 'date-fns';

const statusColors: { [key: string]: string } = {
  'Dipinjam': 'bg-blue-200 text-blue-800',
  'Dikembalikan': 'bg-green-200 text-green-800',
  'Menunggu Persetujuan': 'bg-yellow-200 text-yellow-800',
  'Ditolak': 'bg-red-200 text-red-800',
};

export default function StudentHistoryPage() {
  // Mocking as the first student
  const currentStudentId = students[0].id;
  const { loans } = useLibrary();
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
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {myLoans.length > 0 ? (
              myLoans.map(loan => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium">{getBookTitle(loan.bookId)}</TableCell>
                  <TableCell>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Badge className={`cursor-pointer border-0 ${statusColors[loan.status]}`}>{loan.status}</Badge>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto">
                        <div className="space-y-2 text-sm">
                          <p><span className="font-semibold">Tgl. Pinjam:</span> {format(new Date(loan.borrowDate), 'dd MMM yyyy')}</p>
                          {loan.returnDate && <p><span className="font-semibold">Tgl. Kembali:</span> {format(new Date(loan.returnDate), 'dd MMM yyyy')}</p>}
                        </div>
                      </PopoverContent>
                    </Popover>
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
