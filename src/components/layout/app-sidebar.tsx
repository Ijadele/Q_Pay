/* eslint-disable @next/next/no-img-element */
"use client";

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
  sublink,
}: {
  icon: string;
  label: string;
  href?: string;
  currentPath: string;
  logout?: boolean;
  sublink?: {
    title: string;
    url: string;
    icon: string;
  }[];
}) => {
  const { mutateAsync: logoutUser } = useLogout();

  const handlelogout = async () => {
    try {
      await logoutUser();
      window.location.href = href as string;
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div
      className={cn(
        "relative pr-2 before:absolute before:top-0 before:-left-0 before:h-full before:w-2 before:rounded-tr-md before:rounded-br-md before:transition-all before:duration-300",
        {
          "before:bg-primary": currentPath === href,
        },
      )}
      onClick={logout ? handlelogout : undefined}
    >
      <Link
        href={href || "#"}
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
      {sublink && sublink.length > 0 && (
        <div className="mt-2 ml-10 space-y-1">
          {sublink.map((sub) => (
            <Link
              key={sub.title}
              href={sub.url}
              className={cn(
                "hover:bg-primary/10 flex items-center space-x-2 rounded-md p-2.5",
                {
                  "bg-primary hover:bg-primary/90 text-white":
                    currentPath === sub.url,
                },
              )}
            >
              <span className="text-sm">{sub.title}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export function AppSidebar({
  isSidebarOpen = true,
  // setIsSidebarOpen,
}: {
  isSidebarOpen: boolean;
  setIsSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const pathName = usePathname();

  return (
    <aside
      className={cn(
        "fixed top-0 z-50 h-screen w-72 bg-white pb-40 transition-all duration-300",
        {
          "left-0": isSidebarOpen,
          "-left-full": !isSidebarOpen,
        },
      )}
    >
      <header className="mx-auto flex max-w-52 items-center justify-center border-none px-4 py-8">
        <Logo secondary />
      </header>
      <nav>
        <div className="flex flex-col space-y-0.5 p-0">
          <div className="flex flex-col space-y-0.5 p-0">
            {sidebarMenu.map((item) => (
              <LinkItem
                key={item.title}
                icon={item.icon}
                label={item.title}
                href={item.url}
                currentPath={pathName}
              />
            ))}
          </div>
        </div>
        <hr className="mx-auto my-4 w-4/5" />
        <p className="mx-auto py-1 text-center text-sm text-gray-500">PAGES</p>
        <div className="flex flex-col space-y-0.5 p-0">
          {sidebarPages.map((item) => (
            <LinkItem
              key={item.title}
              icon={item.icon}
              label={item.title}
              href={item.url}
              currentPath={pathName}
            />
          ))}
        </div>
      </nav>

      <div className="absolute right-0 bottom-0 left-0 flex flex-col space-y-0.5 bg-white p-0">
        <LinkItem
          icon="/icons/Component 16(1).svg"
          label="Settings"
          href="settings"
          currentPath={pathName}
        />
        <LinkItem
          icon="/icons/Component 16.svg"
          label="Logout"
          href="/"
          currentPath={pathName}
          logout={true}
        />
      </div>
    </aside>
  );
}
