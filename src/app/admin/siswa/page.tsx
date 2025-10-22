'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, PlusCircle } from "lucide-react";
import { students as initialStudents, type Student } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { useState, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { id as indonesia } from 'date-fns/locale';

const levelColors: { [key: string]: string } = {
  SD: 'bg-yellow-200 text-yellow-800',
  SMP: 'bg-blue-200 text-blue-800',
  SMA: 'bg-green-200 text-green-800',
};

const formSchema = z.object({
  name: z.string().min(1, { message: 'Nama siswa tidak boleh kosong.' }),
  nis: z.string().min(1, { message: 'NIS tidak boleh kosong.' }),
  class: z.string().min(1, { message: 'Kelas tidak boleh kosong.' }),
  level: z.enum(['SD', 'SMP', 'SMA'], { required_error: 'Pilih jenjang yang sesuai.' }),
  registrationDate: z.date({ required_error: 'Tanggal daftar tidak boleh kosong.' }),
});

export default function ManageStudentsPage() {
  const [open, setOpen] = useState(false);
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const { toast } = useToast();

  const sortedStudents = useMemo(() => {
    return [...students].sort((a, b) => b.registrationDate.getTime() - a.registrationDate.getTime());
  }, [students]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nis: '',
      name: '',
      class: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newStudent: Student = {
      id: `student-${Date.now()}`, // Generate a unique ID
      ...values,
    };
    
    setStudents(currentStudents => [...currentStudents, newStudent]);

    toast({
      title: 'Siswa Ditambahkan!',
      description: `${values.name} telah berhasil didaftarkan.`,
    });
    setOpen(false); // Close the dialog
    form.reset(); // Reset form fields
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Kelola Siswa</h1>
          <p className="text-muted-foreground">Lihat dan daftarkan siswa baru.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Daftarkan Siswa
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline">Daftarkan Siswa Baru</DialogTitle>
              <DialogDescription>
                Isi detail siswa di bawah ini untuk menambahkannya ke sistem.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Fajar Ramadhan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nis"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>NIS (Nomor Induk Siswa)</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: 1005" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="class"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kelas</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: 12 IPS 2" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="level"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenjang</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih jenjang pendidikan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="SD">SD</SelectItem>
                          <SelectItem value="SMP">SMP</SelectItem>
                          <SelectItem value="SMA">SMA</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="registrationDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Tanggal Pendaftaran</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP", { locale: indonesia })
                              ) : (
                                <span>Pilih tanggal</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit">Simpan Siswa</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>NIS</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Jenjang</TableHead>
              <TableHead>Tanggal Daftar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedStudents.map(student => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell className="font-mono">{student.nis}</TableCell>
                <TableCell>{student.class}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border-0 ${levelColors[student.level]}`}>
                    {student.level}
                  </Badge>
                </TableCell>
                <TableCell>{format(student.registrationDate, 'PPP', { locale: indonesia })}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
