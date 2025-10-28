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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookCopy, Check, BookOpenCheck, Hourglass, X } from "lucide-react";
import { books, students, type Book as BookType, type Student as StudentType } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { addDays, format, differenceInDays, startOfToday } from 'date-fns';
import { useLibrary } from '@/context/library-context';
import { StudentDetailDialog } from '@/components/admin/student-detail-dialog';


interface BookAvailability extends BookType {
  borrowed: number;
  available: number;
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const { loans, approveLoan, rejectLoan, returnLoan } = useLibrary();

  const totalBooks = books.reduce((sum, book) => sum + book.stock, 0);
  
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
    returnLoan(loanId);
    toast({
      title: "Buku Dikembalikan",
      description: "Status peminjaman telah diperbarui.",
    });
  };
  
  const handleApproveLoan = (loanId: string) => {
    approveLoan(loanId);
    toast({
      title: "Peminjaman Disetujui",
      description: "Buku telah dipinjamkan kepada siswa.",
    });
  };

  const handleRejectLoan = (loanId: string) => {
    rejectLoan(loanId);
    toast({
      variant: 'destructive',
      title: "Peminjaman Ditolak",
      description: "Permintaan peminjaman telah dibatalkan.",
    });
  };

  const getExpectedReturnDate = (borrowDate: string) => {
    const date = new Date(borrowDate);
    const expectedReturnDate = addDays(date, 10);
    return expectedReturnDate;
  };
  
  const getReturnCountdown = (returnDate: Date) => {
    const today = startOfToday();
    const diff = differenceInDays(returnDate, today);

    if (diff < 0) {
      return { text: `Terlambat ${Math.abs(diff)} hari`, color: 'text-red-500 animate-pulse font-semibold', diff };
    }
    if (diff <= 3) {
      return { text: `Sisa ${diff} hari`, color: 'text-orange-500 font-semibold', diff };
    }
    return { text: `Sisa ${diff} hari`, color: 'text-green-600', diff };
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard Admin</h1>
        <p className="text-muted-foreground">Statistik dan ringkasan aktivitas perpustakaan.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Dialog>
          <DialogTrigger asChild>
             <Card className="cursor-pointer hover:bg-blue-50/50 transition-colors col-span-2 md:col-span-1">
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
      </div>

      <Card>
        <Tabs defaultValue="requests">
          <CardHeader>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="requests">
                <Hourglass className="mr-2"/>
                Permintaan ({pendingLoans.length})
              </TabsTrigger>
              <TabsTrigger value="borrowed">
                <BookOpenCheck className="mr-2"/>
                Buku Terpinjam ({borrowedLoans.length})
              </TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
            <TabsContent value="requests" className="m-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Siswa</TableHead>
                    <TableHead>NIS</TableHead>
                    <TableHead>Nama Buku</TableHead>
                    <TableHead>Tanggal Pinjam</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingLoans.length > 0 ? (
                    pendingLoans.map(loan => {
                      const student = getStudentInfo(loan.studentId);
                      return (
                        <TableRow key={loan.id}>
                          <TableCell className="font-medium">{student?.name || 'N/A'}</TableCell>
                          <TableCell className="font-mono">{student?.nis || 'N/A'}</TableCell>
                          <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                          <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button variant="secondary" size="sm" onClick={() => handleApproveLoan(loan.id)}>
                              <Check className="mr-1 h-4 w-4"/>
                              Setujui
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleRejectLoan(loan.id)}>
                              <X className="mr-1 h-4 w-4"/>
                              Tolak
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                        Tidak ada permintaan peminjaman saat ini.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="borrowed" className="m-0">
              <TooltipProvider>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Siswa</TableHead>
                      <TableHead>NIS</TableHead>
                      <TableHead>Nama Buku</TableHead>
                      <TableHead>Tanggal Pinjam</TableHead>
                      <TableHead>Tanggal Kembali</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {borrowedLoans.length > 0 ? (
                      borrowedLoans.map(loan => {
                        const student = getStudentInfo(loan.studentId);
                        const expectedReturnDate = getExpectedReturnDate(loan.borrowDate);
                        const countdown = getReturnCountdown(expectedReturnDate);
                        
                        if (!student) return null;

                        return (
                          <TableRow key={loan.id}>
                            <TableCell>
                               <StudentDetailDialog student={student}>
                                <span className="font-medium cursor-pointer hover:underline">{student.name}</span>
                              </StudentDetailDialog>
                            </TableCell>
                            <TableCell className="font-mono">{student?.nis || 'N/A'}</TableCell>
                            <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                            <TableCell>{new Date(loan.borrowDate).toLocaleDateString('id-ID')}</TableCell>
                            <TableCell>
                              <Tooltip>
                                <TooltipTrigger>
                                  <span className={countdown.color}>
                                    {format(expectedReturnDate, 'dd/MM/yyyy')}
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{countdown.text}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="secondary" size="sm" onClick={() => handleReturnBook(loan.id)}>
                                <Check className="mr-1 h-4 w-4"/>
                                Selesai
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
              </TooltipProvider>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
