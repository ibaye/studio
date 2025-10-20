import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/logo';

export default function Home() {
  const landingImage = PlaceHolderImages.find(p => p.id === 'landing-banner-1');

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center space-y-8">
        <Card className="w-full max-w-md overflow-hidden shadow-2xl">
          <CardHeader className="p-0">
            {landingImage && (
              <Image
                src={landingImage.imageUrl}
                alt={landingImage.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={landingImage.imageHint}
                priority
              />
            )}
          </CardHeader>
          <CardContent className="p-6 text-center">
            <div className="flex justify-center mb-4">
              <Logo />
            </div>
            <CardTitle className="text-3xl font-bold font-headline text-gray-800">
              Selamat Datang di BukuKita
            </CardTitle>
            <CardDescription className="mt-2 text-lg">
              Gerbang menuju dunia pengetahuan untuk seluruh siswa.
            </CardDescription>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild className="w-full sm:w-auto" size="lg">
                <Link href="/login/admin">
                  Login Admin <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild className="w-full sm:w-auto" variant="secondary" size="lg">
                <Link href="/login/siswa">
                  Login Siswa <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
