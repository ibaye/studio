'use client';

import { useParams } from 'next/navigation';
import { useLibrary } from '@/context/library-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookUp, BookCheck, Info, CalendarClock, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BookDetailPage() {
  const params = useParams();
  const { id } = params;
  const { books, loans, requestLoan } = useLibrary();
  const { toast } = useToast();

  const book = books.find(b => b.id === id);

  if (!book) {
    return <div>Buku tidak ditemukan.</div>;
  }
  
  // Mocking studentId as the first student
  const studentId = 'student-1';
  const existingLoan = loans.find(l => l.bookId === book.id && l.studentId === studentId && (l.status === 'Dipinjam' || l.status === 'Menunggu Persetujuan'));

  const availableStock = book.stock - loans.filter(loan => loan.bookId === book.id && loan.status === 'Dipinjam').length;

  const handleBorrow = () => {
    requestLoan(book.id, studentId);
    toast({
      title: 'Permintaan Terkirim',
      description: 'Peminjaman sedang menunggu persetujuan admin.',
    });
  };

  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId) || PlaceHolderImages.find(p => p.id === 'book-cover-default');

  return (
    <div className="space-y-8">
       <Button variant="outline" asChild>
        <Link href="/siswa/dashboard" className="inline-flex items-center gap-2">
           <ArrowLeft className="h-4 w-4" />
           Kembali ke Daftar Buku
        </Link>
      </Button>

      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-3">
          <div className="md:col-span-1">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={book.title}
                width={600}
                height={800}
                className="w-full h-full object-cover"
                data-ai-hint={coverImage.imageHint}
                priority
              />
            )}
          </div>
          <div className="md:col-span-2 flex flex-col">
            <CardHeader className="space-y-4">
              <CardTitle className="text-3xl font-headline">{book.title}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>oleh {book.author}</span>
                <span>&bull;</span>
                <span>{book.publisher}, {book.year}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="gap-1.5 pl-1.5"><CalendarClock className="h-3.5 w-3.5" /> {book.pages} Halaman</Badge>
                <Badge variant="secondary" className="gap-1.5 pl-1.5"><Users className="h-3.5 w-3.5" /> Stok Tersedia: {availableStock}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2"><Info className="h-4 w-4" />Sinopsis</h3>
                <CardDescription className="text-base leading-relaxed text-foreground/80">
                  {book.synopsis}
                </CardDescription>
              </div>
              
              <div className="pt-4">
                {existingLoan ? (
                   <Button size="lg" disabled className="w-full">
                    <BookCheck className="mr-2" />
                    {existingLoan.status === 'Dipinjam' ? 'Sedang Dipinjam' : 'Permintaan Terkirim'}
                  </Button>
                ) : (
                  <Button size="lg" className="w-full" onClick={handleBorrow} disabled={availableStock <= 0}>
                    <BookUp className="mr-2" />
                    {availableStock > 0 ? 'Pinjam Buku Ini' : 'Stok Habis'}
                  </Button>
                )}
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
}
