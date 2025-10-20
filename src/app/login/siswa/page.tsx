import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StudentLoginForm } from '@/components/auth/student-login-form';
import { Logo } from '@/components/logo';

export default function StudentLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-headline">Login Siswa</CardTitle>
          <CardDescription>Masuk dengan NIS untuk melihat dan meminjam buku.</CardDescription>
        </CardHeader>
        <CardContent>
          <StudentLoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
