"use client";

import { Home, Flame, Youtube, User } from "lucide-react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "../logo";
import { AppHeader } from "./header";

const menuItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shorts", label: "Shorts", icon: Flame },
  { href: "/subscriptions", label: "Subscriptions", icon: Youtube },
  { href: "/you", label: "You", icon: User },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
    <Sidebar collapsible="icon" className="hidden md:flex">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.label}>
            <Link href={item.href} passHref legacyBehavior>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
    </>
  );
}
