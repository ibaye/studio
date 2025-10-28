import { students } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function StudentProfilePage() {
  // Mocking the logged-in student as the first student
  const student = students[0];
  const initial = student.name.charAt(0).toUpperCase();
  const profileImage = PlaceHolderImages.find(p => p.id === 'student-profile-citra');


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Profil Saya</h1>
        <p className="text-muted-foreground">Informasi detail mengenai akun siswa Anda.</p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardHeader className="items-center text-center">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={profileImage?.imageUrl} alt={student.name} />
            <AvatarFallback className="text-4xl">{initial}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">{student.name}</CardTitle>
          <CardDescription>Siswa Perpustakaan BukuKita</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">NIS (Nomor Induk Siswa)</p>
            <p className="font-mono text-lg">{student.nis}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Nomor WhatsApp</p>
            <p className="text-lg">{student.whatsapp}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Bio</p>
            <p className="text-lg italic text-foreground/80">"{student.bio}"</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
