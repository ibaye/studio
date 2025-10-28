'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

  // Separate loans into active (ongoing) and completed (history)
  const activeLoans = loans
    .filter(loan => loan.studentId === currentStudentId && loan.status !== 'Dikembalikan' && loan.status !== 'Ditolak')
    .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime());

  const completedLoans = loans
    .filter(loan => loan.studentId === currentStudentId && loan.status === 'Dikembalikan')
    .sort((a, b) => new Date(b.returnDate!).getTime() - new Date(a.returnDate!).getTime());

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
        <h1 className="text-3xl font-bold font-headline">Aktivitas Saya</h1>
        <p className="text-muted-foreground">Lacak buku yang sedang kamu pinjam dan lihat riwayat peminjamanmu.</p>
      </div>

      <Card>
        <Tabs defaultValue="active">
           <CardHeader>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="active">Peminjaman Aktif</TabsTrigger>
              <TabsTrigger value="history">Riwayat Pinjaman</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
            <TabsContent value="active" className="m-0">
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Judul Buku</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tanggal Pinjam</TableHead>
                    <TableHead>Tanggal Kembali Seharusnya</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeLoans.length > 0 ? (
                    activeLoans.map(loan => (
                      <TableRow key={loan.id}>
                        <TableCell className="font-medium">{getBookTitle(loan.bookId)}</TableCell>
                        <TableCell>
                          <Badge className={`border-0 ${statusColors[loan.status]}`}>{loan.status}</Badge>
                        </TableCell>
                        <TableCell>{formatDate(loan.borrowDate)}</TableCell>
                        <TableCell>{getExpectedReturnDate(loan.borrowDate)}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center h-24">
                        Tidak ada peminjaman yang sedang aktif.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="history" className="m-0">
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Judul Buku</TableHead>
                    <TableHead>Tanggal Pinjam</TableHead>
                    <TableHead>Tanggal Selesai</TableHead>
                    <TableHead>Tanggal Kembali Seharusnya</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedLoans.length > 0 ? (
                    completedLoans.map(loan => (
                      <TableRow key={loan.id}>
                        <TableCell className="font-medium">{getBookTitle(loan.bookId)}</TableCell>
                        <TableCell>{formatDate(loan.borrowDate)}</TableCell>
                        <TableCell>{formatDate(loan.returnDate)}</TableCell>
                        <TableCell>{getExpectedReturnDate(loan.borrowDate)}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center h-24">
                        Kamu belum pernah mengembalikan buku.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
