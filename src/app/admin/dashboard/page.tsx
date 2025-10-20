import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Book, BookCopy, Check, Users, X } from "lucide-react";
import { books, students, loans } from "@/lib/data";

export default function AdminDashboard() {
  const totalBooks = books.reduce((sum, book) => sum + book.stock, 0);
  const totalStudents = students.length;
  const borrowedBooks = loans.filter(loan => loan.status === 'Dipinjam').length;

  const pendingLoans = loans.filter(loan => loan.status === 'Menunggu Persetujuan');

  const getStudentName = (studentId: string) => students.find(s => s.id === studentId)?.name || 'N/A';
  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard Admin</h1>
        <p className="text-muted-foreground">Statistik dan ringkasan aktivitas perpustakaan.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jumlah Total Buku</CardTitle>
            <BookCopy className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBooks}</div>
            <p className="text-xs text-muted-foreground">Total semua eksemplar</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Siswa Terdaftar</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">Total siswa di semua jenjang</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Buku Sedang Dipinjam</CardTitle>
            <Book className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{borrowedBooks}</div>
            <p className="text-xs text-muted-foreground">Buku yang sedang dalam sirkulasi</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Permintaan Peminjaman</h2>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Siswa</TableHead>
                <TableHead>Judul Buku</TableHead>
                <TableHead>Tanggal Pinjam</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingLoans.length > 0 ? (
                pendingLoans.map(loan => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium">{getStudentName(loan.studentId)}</TableCell>
                    <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                    <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                    <TableCell className="text-right space-x-2">
                       <Button variant="secondary" size="sm">
                         <Check className="mr-1 h-4 w-4"/>
                         Setujui
                      </Button>
                      <Button variant="destructive" size="sm">
                         <X className="mr-1 h-4 w-4"/>
                         Tolak
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    Tidak ada permintaan peminjaman saat ini.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
