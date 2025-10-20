import { books } from "@/lib/data";
import { BookCard } from "@/components/shared/book-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Daftar Buku</h1>
        <p className="text-muted-foreground">Temukan buku favoritmu dan mulai petualangan membaca!</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Cari judul, pengarang, atau kategori..." className="pl-10" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {books.map(book => (
          <BookCard key={book.id} book={book} role="student" />
        ))}
      </div>
    </div>
  );
}
