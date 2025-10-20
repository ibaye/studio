import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/shared/user-nav';
import { Logo } from '../logo';

export function Header({ userType }: { userType: 'admin' | 'student' }) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <div className="hidden md:block">
          <Logo />
        </div>
      </div>
      <div className="flex w-full items-center justify-end gap-4">
        <UserNav userType={userType} />
      </div>
    </header>
  );
}
