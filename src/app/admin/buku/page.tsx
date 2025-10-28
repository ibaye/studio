'use client';

import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { BookCard } from "@/components/shared/book-card";
import { useLibrary } from "@/context/library-context";
import { AddBookForm } from "@/components/admin/add-book-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";

export default function ManageBooksPage() {
  const { books } = useLibrary();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Kelola Buku</h1>
          <p className="text-muted-foreground">Tambah, edit, atau hapus data buku di perpustakaan.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Tambah Buku
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Buku Baru</DialogTitle>
              <DialogDescription>
                Isi detail di bawah ini untuk menambahkan buku baru ke koleksi perpustakaan.
              </DialogDescription>
            </DialogHeader>
            <AddBookForm setOpen={setOpen} />
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {books.map(book => (
          <BookCard key={book.id} book={book} role="admin" />
        ))}
      </div>
    </div>
  );
}
