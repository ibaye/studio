'use client';

import { books as allBooks } from "@/lib/data";
import { BookCard } from "@/components/shared/book-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useLibrary } from "@/context/library-context";
import { useState, useMemo } from "react";

export default function StudentDashboard() {
  const { loans } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');

  const availableBooks = useMemo(() => {
    return allBooks.map(book => {
      const borrowedCount = loans.filter(loan => loan.bookId === book.id && loan.status === 'Dipinjam').length;
      const stock = book.stock - borrowedCount;
      return { ...book, stock };
    }).filter(book => 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [loans, searchTerm]);


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Daftar Buku</h1>
        <p className="text-muted-foreground">Temukan buku favoritmu dan mulai petualangan membaca!</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Cari judul atau pengarang..." 
          className="pl-10" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {availableBooks.map(book => (
          <BookCard key={book.id} book={book} role="student" />
        ))}
      </div>
    </div>
  );
}
