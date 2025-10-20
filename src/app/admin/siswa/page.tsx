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
import { PlusCircle } from "lucide-react";
import { students } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const levelColors: { [key: string]: string } = {
  SD: 'bg-yellow-200 text-yellow-800',
  SMP: 'bg-blue-200 text-blue-800',
  SMA: 'bg-green-200 text-green-800',
};

export default function ManageStudentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Kelola Siswa</h1>
          <p className="text-muted-foreground">Lihat dan daftarkan siswa baru.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Daftarkan Siswa
        </Button>
      </div>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>NIS</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Jenjang</TableHead>
              <TableHead>Kelas</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map(student => (
              <TableRow key={student.id}>
                <TableCell className="font-mono">{student.nis}</TableCell>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border-0 ${levelColors[student.level]}`}>
                    {student.level}
                  </Badge>
                </TableCell>
                <TableCell>{student.class}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
