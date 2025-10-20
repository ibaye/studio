import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { books } from "@/lib/data";
import { BookCard } from "@/components/shared/book-card";

export default function ManageBooksPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Kelola Buku</h1>
          <p className="text-muted-foreground">Tambah, edit, atau hapus data buku di perpustakaan.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Tambah Buku
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {books.map(book => (
          <BookCard key={book.id} book={book} role="admin" />
        ))}
      </div>
    </div>
  );
}
