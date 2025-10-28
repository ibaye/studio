'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { books, students } from "@/lib/data";
import { Search, Calendar } from "lucide-react";
import { useState, useMemo } from "react";
import { addDays, format } from 'date-fns';
import { id as indonesiaLocale } from 'date-fns/locale';
import { useLibrary } from "@/context/library-context";

export default function LoanHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { loans } = useLibrary();

  const getStudentInfo = (studentId: string) => students.find(s => s.id === studentId);
  const getBookTitle = (bookId: string) => books.find(b => b.id === bookId)?.title || 'N/A';
  
  const getExpectedReturnDate = (borrowDate: string) => {
    const date = new Date(borrowDate);
    const expectedReturnDate = addDays(date, 10);
    return format(expectedReturnDate, 'dd/MM/yyyy');
  };

  const returnedLoans = useMemo(() => {
    // Filter for returned loans first
    const filtered = loans.filter(loan => loan.status === 'Dikembalikan' && loan.returnDate);

    // Sort by return date, newest first
    const sorted = filtered.sort((a, b) => new Date(b.returnDate!).getTime() - new Date(a.returnDate!).getTime());
    
    // If no search term, return the sorted list
    if (!searchTerm.trim()) return sorted;

    // Otherwise, filter the sorted list by search term
    return sorted.filter(loan => {
      const student = getStudentInfo(loan.studentId);
      const searchTermLower = searchTerm.toLowerCase();
      return (
        student?.name.toLowerCase().includes(searchTermLower) ||
        student?.nis.includes(searchTermLower)
      );
    });
  }, [loans, searchTerm]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Riwayat Peminjaman</h1>
        <p className="text-muted-foreground">Lacak semua transaksi peminjaman buku yang telah selesai.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari berdasarkan NIS atau Nama Siswa..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2" disabled>
          <Calendar className="h-4 w-4" />
          <span>Filter Tanggal</span>
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>NIS</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Judul Buku</TableHead>
              <TableHead>Tanggal Pinjam</TableHead>
              <TableHead>Tanggal Selesai</TableHead>
              <TableHead>Tanggal Kembali Seharusnya</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {returnedLoans.length > 0 ? (
              returnedLoans.map(loan => {
                const student = getStudentInfo(loan.studentId);
                return (
                  <TableRow key={loan.id}>
                    <TableCell className="font-mono">{student?.nis}</TableCell>
                    <TableCell className="font-medium">{student?.name}</TableCell>
                    <TableCell>{getBookTitle(loan.bookId)}</TableCell>
                    <TableCell>{format(new Date(loan.borrowDate), 'dd MMM yyyy', { locale: indonesiaLocale })}</TableCell>
                    <TableCell>{loan.returnDate ? format(new Date(loan.returnDate), 'dd MMM yyyy', { locale: indonesiaLocale }) : '-'}</TableCell>
                    <TableCell>{getExpectedReturnDate(loan.borrowDate)}</TableCell>
                  </TableRow>
                )
              })
            ) : (
               <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                   {searchTerm ? `Tidak ada riwayat untuk "${searchTerm}".` : "Tidak ada data riwayat peminjaman yang selesai."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
