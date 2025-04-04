"use client";
import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import LogoSecondary from "../global/logo2";
import { usePathname } from "next/navigation";

// Menu items.
const dashboardItem = [
  {
    title: "Dashboard",
    url: "#",
    icon: Home,
  },
  {
    title: "Products",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Qr Management",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Order Management",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

const pageItems = [
  {
    title: "Receipt Generation",
    url: "#",
    icon: Home,
  },
  {
    title: "Analytics",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Account",
    url: "#",
    icon: Calendar,
  },
];

const LinkItem = ({
  icon: Icon,
  label,
  href,
  currentPath,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
  currentPath: string;
}) => {
  return (
    <div>
      <a href={href} className="flex items-center space-x-2">
        <Icon />
        <span>{label}</span>
        {currentPath}
      </a>
    </div>
  );
};

export function AppSidebar() {
  const pathName = usePathname();

  return (
    <Sidebar className="border-none bg-white">
      <SidebarHeader className="mx-auto flex max-w-52 items-center justify-center border-none px-4 py-10">
        <LogoSecondary />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {dashboardItem.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <LinkItem
                      icon={item.icon}
                      label={item.title}
                      href={item.url}
                      currentPath={pathName}
                    />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {pageItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <LinkItem
                      icon={item.icon}
                      label={item.title}
                      href={item.url}
                      currentPath={pathName}
                    />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <LinkItem
          icon={Settings}
          label="Settings"
          href="settings"
          currentPath={pathName}
        />
        <LinkItem
          icon={Settings}
          label="Logout"
          href="settings"
          currentPath={pathName}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
