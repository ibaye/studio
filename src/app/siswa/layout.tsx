import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { StudentSidebar } from '@/components/siswa/student-sidebar';
import { Header } from '@/components/shared/header';
import { LibraryProvider } from '@/context/library-context';

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <LibraryProvider>
      <SidebarProvider>
        <Sidebar>
          <StudentSidebar />
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <Header userType="student" />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </LibraryProvider>
  );
}
