"use client"

import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react"
import type { ElementType } from "react";

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function NavMain({
  items,
}: {
  items: {
    label: string
    href: string
    icon?: Icon | ElementType
  }[]
}) {

    const pathname = usePathname();

  const isActive = (url: string): boolean => {
    return (
      (pathname === "/" && url === "/") ||
      pathname === url ||
      pathname.startsWith(`${url}/`)
    );
  };

  return (
    <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => {
            return (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  tooltip={item.label}
                  asChild
                  //   size={"lg"}
                  className={cn(
                    isActive(item.href) &&
                      "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                  )}
                >
                  <Link href={item.href} className="flex items-center gap-2">
                    {item.icon && <item.icon />}
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
