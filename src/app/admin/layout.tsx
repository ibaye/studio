import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { Header } from '@/components/shared/header';
import { LibraryProvider } from '@/context/library-context';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <LibraryProvider>
      <SidebarProvider>
        <Sidebar>
          <AdminSidebar />
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <Header userType="admin" />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </LibraryProvider>
  );
}
