"use client";
import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarFooter,
} from "@workspace/ui/components/sidebar";
import { Home, Search, Settings, Users, ChevronDown } from "lucide-react";
import NavUser from "@workspace/ui/components/nav-user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ROUTES_NAVIGATION from "@/constants/routes";

const groups = [
  {
    label: "Application",
    items: [
      { title: "Home", url: "/dashboard", icon: Home },
      {
        title: "Search Providers",
        url: "/search",
        icon: Search,
        children: [
          { title: "Search C", url: "/searchc" },
          { title: "Search S", url: "/searchs" },
          { title: "Intelx", url: "/intelx" },
          { title: "Epieos", url: "/epieos" },
          { title: "Snusbase", url: "/snusbase" },
        ],
      },
    ],
  },
  {
    label: "Management",
    items: [
      {
        title: "Tools",
        url: "#",
        icon: Search,
        children: [
          { title: "Telegram Username", url: "/tools/telegram-username" },
          { title: "Chat IA ", url: "/tools/chat" },
        ],
      },

      {
        title: "Users",
        url: "/users",
        icon: Users,
        children: [
          { title: "Create User", url: "/users" },
          { title: "User Lists", url: "/users" },
        ],
      },
    ],
  },
  {
    label: "Preferences",
    items: [
      {
        title: "Settings",
        url: "#",
        icon: Settings,
        children: [{ title: "Profile", url: "/profile" }],
      },
    ],
  },
];

export function AppSidebar() {
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({});
  const router = useRouter();
  const toggleOpen = (title: string) => {
    setOpenItems((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Sidebar>
      <SidebarContent className="p-2.5">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.children ? (
                      <SidebarMenuButton
                        type="button"
                        onClick={() => toggleOpen(item.title)}
                        className="flex items-center gap-2"
                      >
                        {item.icon && <item.icon className="w-4 h-4" />}
                        <span>{item.title}</span>
                        {/* Chevron: usar rotate-0 -> rotate-180 para evitar giros largos */}
                        <span
                          className={`ml-auto transform-gpu transition-transform duration-200 ease-in-out ${
                            openItems[item.title] ? "rotate-180" : "-rotate-90"
                          }`}
                        >
                          <ChevronDown size={18} />
                        </span>
                      </SidebarMenuButton>
                    ) : (
                      <SidebarMenuButton asChild>
                        <Link href={item.url} className="flex items-center gap-2">
                          {item.icon && <item.icon className="w-4 h-4" />}
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    )}

                    {/* Submenu: siempre renderizado pero con transición suave en max-height, opacity y translate */}
                    {item.children && (
                      <SidebarMenuSub
                        className={`overflow-hidden transition-all duration-300 ease-in-out origin-top ${
                          openItems[item.title]
                            ? "max-h-64 opacity-100 translate-y-0"
                            : "max-h-0 opacity-0 -translate-y-2"
                        }`}
                        aria-hidden={!openItems[item.title]}
                      >
                        {item.children.map((sub) => (
                          <SidebarMenuSubItem key={sub.title}>
                            <SidebarMenuSubButton asChild>
                              <Link href={sub.url}>{sub.title}</Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            avatar: "https://via.placeholder.com/150",
            email: "user@example.com",
            name: "John Doe",
          }}
          onLogout={() => router.push(ROUTES_NAVIGATION.LOGIN)}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
