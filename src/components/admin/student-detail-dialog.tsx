'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { type Student } from '@/lib/data';
import { ReactNode } from 'react';
import { Button } from '../ui/button';
import { PhoneOutgoing } from 'lucide-react';

interface StudentDetailDialogProps {
  student: Student;
  children: ReactNode;
}

export function StudentDetailDialog({ student, children }: StudentDetailDialogProps) {

  const formatWhatsAppLink = (number: string) => {
    // Remove non-digit characters and replace leading '0' with '62'
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.startsWith('0')) {
      return `https://wa.me/62${cleaned.substring(1)}`;
    }
    return `https://wa.me/${cleaned}`;
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{student.name}</DialogTitle>
          <DialogDescription>Detail Informasi Siswa</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">NIS</span>
            <span className="font-mono font-semibold">{student.nis}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Jenis Kelamin</span>
            <span className="font-semibold">{student.gender}</span>
          </div>
           <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Nomor WhatsApp</span>
            <Button variant="ghost" asChild size="sm">
              <a href={formatWhatsAppLink(student.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <PhoneOutgoing className="h-4 w-4" />
                {student.whatsapp}
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
