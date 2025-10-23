'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { type Book } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Pencil, Trash, BookUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLibrary } from '@/context/library-context';

interface BookCardProps {
  book: Book;
  role: 'admin' | 'student';
}

export function BookCard({ book, role }: BookCardProps) {
  const { toast } = useToast();
  const { requestLoan } = useLibrary();
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId) || PlaceHolderImages.find(p => p.id === 'book-cover-default');

  const handleBorrow = () => {
    // Mocking studentId as the first student
    requestLoan(book.id, 'student-1');
    toast({
      title: 'Permintaan Terkirim',
      description: 'Peminjaman sedang menunggu persetujuan admin.',
    });
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        {coverImage && (
          <Image
            src={coverImage.imageUrl}
            alt={book.title}
            width={300}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={coverImage.imageHint}
          />
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-base font-bold font-headline leading-tight h-12_ overflow-hidden_">{book.title}</CardTitle>
        <CardDescription className="text-xs mt-1">oleh {book.author}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex flex-col items-start gap-4">
        <div className="w-full text-sm text-muted-foreground">Tersedia: {book.stock}</div>
        {role === 'admin' ? (
          <div className="flex w-full gap-2">
            <Button variant="outline" size="sm" className="w-full"><Pencil className="mr-1 h-4 w-4"/> Edit</Button>
            <Button variant="destructive" size="sm" className="w-full"><Trash className="mr-1 h-4 w-4"/> Hapus</Button>
          </div>
        ) : (
          <Button className="w-full" onClick={handleBorrow} disabled={book.stock <= 0}>
            <BookUp className="mr-2 h-4 w-4"/>
            {book.stock > 0 ? 'Pinjam Buku' : 'Stok Habis'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
