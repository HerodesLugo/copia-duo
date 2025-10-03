import { AppSidebar } from "@/components/ui/app-sidebar";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar";
import Navbar from "./navbar";

export default function SidebarProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full min-h-svh">
        <div className="flex items-center justify-between p-2.5">
          <SidebarTrigger />
          <Navbar />
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
}
