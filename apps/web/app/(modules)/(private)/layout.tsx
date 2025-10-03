import SidebarProviderLayout from "@/components/ui/sidebar-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SidebarProviderLayout>{children}</SidebarProviderLayout>;
}
