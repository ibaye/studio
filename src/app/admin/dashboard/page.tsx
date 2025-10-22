'use client';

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Book, BookCopy, Check, Users, X } from "lucide-react";
import { books, students, loans as initialLoans, type Book as BookType, type Student as StudentType, type Loan } from "@/lib/data";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { addDays, format } from 'date-fns';

interface BookAvailability extends BookType {
  borrowed: number;
  available: number;
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const [loans, setLoans] = useState<Loan[]>(initialLoans);

  const totalBooks = 48; // Sesuai permintaan: 8 jenis buku * 6 stok
  const totalStudents = students.length;
  
  const borrowedLoans = loans.filter(loan => loan.status === 'Dipinjam');
  const borrowedBooksCount = borrowedLoans.length;

  const pendingLoans = loans.filter(loan => loan.status === 'Menunggu Persetujuan');

  const getStudentInfo = (studentId: string): StudentType | undefined => students.find(s => s.id === studentId);
  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  const bookAvailability: BookAvailability[] = books.map(book => {
    const borrowedCount = loans.filter(loan => loan.bookId === book.id && loan.status === 'Dipinjam').length;
    return {
      ...book,
      borrowed: borrowedCount,
      available: book.stock - borrowedCount,
    };
  });

  const handleReturnBook = (loanId: string) => {
    setLoans(currentLoans =>
      currentLoans.map(loan =>
        loan.id === loanId ? { ...loan, status: 'Dikembalikan', returnDate: new Date().toISOString() } : loan
      )
    );
    toast({
      title: "Buku Dikembalikan",
      description: "Status peminjaman telah diperbarui.",
    });
  };

  const getExpectedReturnDate = (borrowDate: string) => {
    const date = new Date(borrowDate);
    const expectedReturnDate = addDays(date, 7); // Asumsi peminjaman 7 hari
    return format(expectedReturnDate, 'dd/MM/yyyy');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard Admin</h1>
        <p className="text-muted-foreground">Statistik dan ringkasan aktivitas perpustakaan.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Dialog>
          <DialogTrigger asChild>
             <Card className="cursor-pointer hover:bg-blue-50/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aset Buku</CardTitle>
                <BookCopy className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalBooks}</div>
                <p className="text-xs text-muted-foreground">Total semua eksemplar</p>
              </CardContent>
            </Card>
          </DialogTrigger>
           <DialogContent className="max-w-3xl bg-blue-50">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Rincian Aset Buku</DialogTitle>
              <DialogDescription>
                Daftar semua buku, jumlah stok, dan ketersediaan saat ini.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">No.</TableHead>
                    <TableHead>Nama Buku</TableHead>
                    <TableHead className="text-center">Stok</TableHead>
                    <TableHead className="text-center">Tersedia</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookAvailability.map((book, index) => (
                    <TableRow key={book.id}>
                      <TableCell className="text-center">{index + 1}</TableCell>
                      <TableCell className="font-medium">{book.title}</TableCell>
                      <TableCell className="text-center">{book.stock}</TableCell>
                      <TableCell className="text-center font-bold">{book.available}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>
       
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
        
        <Dialog>
          <DialogTrigger asChild>
            <Card className="cursor-pointer hover:bg-blue-50/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aset Buku Terpinjam</CardTitle>
                <Book className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{borrowedBooksCount}</div>
                <p className="text-xs text-muted-foreground">Buku yang sedang dalam sirkulasi</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl bg-blue-50">
             <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Rincian Aset Buku Terpinjam</DialogTitle>
              <DialogDescription>
                Daftar semua buku yang sedang dipinjam oleh siswa.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal Pinjam</TableHead>
                    <TableHead>Nama Siswa</TableHead>
                    <TableHead>Nama Buku</TableHead>
                    <TableHead>NIS Siswa</TableHead>
                    <TableHead>Tgl Kembali Seharusnya</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {borrowedLoans.length > 0 ? (
                    borrowedLoans.map(loan => {
                      const student = getStudentInfo(loan.studentId);
                      return (
                        <TableRow key={loan.id}>
                          <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                          <TableCell className="font-medium">{student?.name || 'N/A'}</TableCell>
                          <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                          <TableCell className="font-mono">{student?.nis || 'N/A'}</TableCell>
                          <TableCell>{getExpectedReturnDate(loan.borrowDate)}</TableCell>
                          <TableCell className="text-right">
                             <Button variant="secondary" size="icon" onClick={() => handleReturnBook(loan.id)} title="Tandai sebagai Selesai">
                               <Check className="h-4 w-4"/>
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                     <TableRow>
                      <TableCell colSpan={6} className="text-center h-24">
                        Tidak ada buku yang sedang dipinjam.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>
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
                    <TableCell className="font-medium">{getStudentInfo(loan.studentId)?.name || 'N/A'}</TableCell>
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