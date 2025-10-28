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
  title: z.string().min(1, { message: 'Judul tidak boleh kosong.' }),
  author: z.string().min(1, { message: 'Penulis tidak boleh kosong.' }),
  publisher: z.string().min(1, { message: 'Penerbit tidak boleh kosong.' }),
  year: z.coerce.number().min(1000, { message: 'Tahun tidak valid.' }),
  stock: z.coerce.number().min(0, { message: 'Stok tidak boleh negatif.' }),
  pages: z.coerce.number().min(1, { message: 'Jumlah halaman tidak valid.' }),
  synopsis: z.string().min(10, { message: 'Sinopsis minimal 10 karakter.' }),
});

interface AddBookFormProps {
  setOpen: (open: boolean) => void;
}

export function AddBookForm({ setOpen }: AddBookFormProps) {
  const { toast } = useToast();
  const { addBook } = useLibrary();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      author: '',
      publisher: '',
      year: new Date().getFullYear(),
      stock: 1,
      pages: 100,
      synopsis: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newBook: Book = {
      id: `book-${Date.now()}`,
      coverImageId: 'book-cover-default', // Default cover
      ...values,
    };
    
    addBook(newBook);

    toast({
      title: 'Buku Ditambahkan!',
      description: `Buku "${values.title}" telah berhasil ditambahkan ke koleksi.`,
    });
    setOpen(false); // Close the dialog
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Buku</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>
        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tahun</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stok</FormLabel>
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
                <FormLabel>Halaman</FormLabel>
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
          name="synopsis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sinopsis</FormLabel>
              <FormControl>
                <Textarea placeholder="Tulis sinopsis singkat buku di sini..." {...field} rows={4} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter className="pt-4">
          <Button type="submit">Simpan Buku</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
