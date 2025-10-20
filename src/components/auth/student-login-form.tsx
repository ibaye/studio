'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { students } from '@/lib/data';
import { LogIn } from 'lucide-react';

const formSchema = z.object({
  nis: z.string().min(1, { message: 'NIS tidak boleh kosong.' }),
  password: z.string().min(1, { message: 'Password tidak boleh kosong.' }),
});

export function StudentLoginForm() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nis: '',
      password: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Mock authentication
    const studentExists = students.some(s => s.nis === values.nis);
    if (studentExists && values.password === 'password') { // Using a generic password for all students
      toast({
        title: 'Login Berhasil!',
        description: 'Selamat datang di perpustakaan BukuKita.',
      });
      router.push('/siswa/dashboard');
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Gagal',
        description: 'NIS atau password salah.',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="nis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>NIS (Nomor Induk Siswa)</FormLabel>
              <FormControl>
                <Input placeholder="Masukkan NIS Anda" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Masukkan password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg">
           <LogIn className="mr-2 h-4 w-4" />
          Masuk
        </Button>
      </form>
    </Form>
  );
}
