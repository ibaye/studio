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
import { books, students, loans, type Book as BookType } from "@/lib/data";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BookAvailability extends BookType {
  borrowed: number;
  available: number;
}

export default function AdminDashboard() {
  const totalBooks = 48; // Sesuai permintaan: 8 jenis buku * 6 stok
  const totalStudents = students.length;
  const borrowedBooks = loans.filter(loan => loan.status === 'Dipinjam').length;
  const assetImage = PlaceHolderImages.find(p => p.id === 'asset-banner-1');

  const pendingLoans = loans.filter(loan => loan.status === 'Menunggu Persetujuan');

  const getStudentName = (studentId: string) => students.find(s => s.id === studentId)?.name || 'N/A';
  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  const bookAvailability: BookAvailability[] = books.map(book => {
    const borrowedCount = loans.filter(loan => loan.bookId === book.id && loan.status === 'Dipinjam').length;
    return {
      ...book,
      borrowed: borrowedCount,
      available: book.stock - borrowedCount,
    };
  });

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
           <DialogContent className="max-w-3xl bg-blue-50/20">
            <DialogHeader>
                {assetImage && (
                    <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden">
                        <Image
                            src={assetImage.imageUrl}
                            alt={assetImage.description}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={assetImage.imageHint}
                        />
                    </div>
                )}
              <DialogTitle className="font-headline text-2xl">Rincian Aset Buku</DialogTitle>
              <DialogDescription>
                Daftar semua buku, jumlah stok, dan ketersediaan saat ini.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Buku</TableHead>
                    <TableHead className="text-center">Stok</TableHead>
                    <TableHead className="text-center">Tersedia</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookAvailability.map(book => (
                    <TableRow key={book.id}>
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
