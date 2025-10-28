'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogOut, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { admins, students } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function UserNav({ userType }: { userType: 'admin' | 'student' }) {
  const router = useRouter();
  // Mock user data
  const user = userType === 'admin' ? admins[0] : students[0];
  const name = user.name;
  const initial = name.charAt(0).toUpperCase();
  const profileImage = PlaceHolderImages.find(p => p.id === 'student-profile-citra');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={userType === 'student' ? profileImage?.imageUrl : `https://avatar.vercel.sh/${name}.png`} alt={name} />
            <AvatarFallback>{initial}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userType === 'admin' ? (user as typeof admins[0]).username : (user as typeof students[0]).nis}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
             <Link href={userType === 'admin' ? '/admin/dashboard' : '/siswa/profil'}>
              <User className="mr-2 h-4 w-4" />
              <span>Profil</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.back()} className="cursor-pointer">
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span>Kembali</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Keluar</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
