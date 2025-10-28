'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { type Book } from '@/lib/data';
import { useLibrary } from '@/context/library-context';
import { DialogFooter } from '../ui/dialog';

const formSchema = z.object({
  stock: z.coerce.number().min(0, { message: 'Stok tidak boleh kurang dari 0.' }),
  synopsis: z.string().min(10, { message: 'Sinopsis minimal 10 karakter.' }),
  author: z.string().min(1, { message: 'Penulis tidak boleh kosong.' }),
  publisher: z.string().min(1, { message: 'Penerbit tidak boleh kosong.' }),
  pages: z.coerce.number().min(1, { message: 'Jumlah halaman tidak valid.' }),
});

interface EditBookFormProps {
  book: Book;
  setOpen: (open: boolean) => void;
}

export function EditBookForm({ book, setOpen }: EditBookFormProps) {
  const { toast } = useToast();
  const { updateBook } = useLibrary();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stock: book.stock,
      synopsis: book.synopsis,
      author: book.author,
      publisher: book.publisher,
      pages: book.pages,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const updatedBook: Book = {
      ...book,
      ...values,
    };
    
    updateBook(updatedBook);

    toast({
      title: 'Buku Diperbarui!',
      description: `Detail untuk buku "${book.title}" telah berhasil diperbarui.`,
    });
    setOpen(false); // Close the dialog
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stok Buku</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="pages"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jumlah Halaman</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Penulis</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="publisher"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Penerbit</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        <FormField
          control={form.control}
          name="synopsis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sinopsis</FormLabel>
              <FormControl>
                <Textarea placeholder="Tulis sinopsis singkat buku di sini..." {...field} rows={6} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button type="submit">Simpan Perubahan</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
