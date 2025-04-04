/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  // SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Logo from "../global/logo";
import { sidebarMenu, sidebarPages } from "@/data/constants";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLogout } from "@/services/auth";

const LinkItem = ({
  icon,
  label,
  href,
  currentPath,
  logout,
}: {
  icon: string;
  label: string;
  href: string;
  currentPath: string;
  logout?: boolean;
}) => {
  const { mutateAsync: logoutUser } = useLogout();

  const handlelogout = async () => {
    try {
      await logoutUser();
      window.location.href = href;
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div
      className={cn(
        "pr-2 before:absolute before:top-0 before:-left-0 before:h-full before:w-2 before:rounded-tr-md before:rounded-br-md before:transition-all before:duration-300",
        {
          "before:bg-primary": currentPath === href,
        },
      )}
      onClick={logout ? handlelogout : undefined}
    >
      <Link
        href={href}
        className={cn(
          "hover:bg-primary/10 ml-7 flex items-center space-x-2 rounded-md p-2.5",
          {
            "bg-primary hover:bg-primary/90 text-white": currentPath === href,
          },
        )}
      >
        <img
          src={icon}
          alt={icon}
          className={cn("brightness-0", {
            invert: currentPath === href,
          })}
        />
        <span className="text-sm">{label}</span>
      </Link>
    </div>
  );
};

export function AppSidebar() {
  const pathName = usePathname();

  return (
    <Sidebar className="border-none bg-white">
      <SidebarHeader className="mx-auto flex max-w-52 items-center justify-center border-none px-4 py-8">
        <Logo secondary />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {sidebarMenu.map((item) => (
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
        {/* --------- */}
        <hr />
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="mx-auto text-center">
            PAGES
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {sidebarPages.map((item) => (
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
          icon="icons/Component 16(1).svg"
          label="Settings"
          href="settings"
          currentPath={pathName}
        />
        <LinkItem
          icon="icons/Component 16.svg"
          label="Logout"
          href="/"
          currentPath={pathName}
          logout={true}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
