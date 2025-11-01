"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { usePathname } from "next/navigation";

import {
  Building,
  FileText,
  Heart,
  Home,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { NAVBAR_HEIGHT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar"
import Image from "next/image";


type AppSidebarProps = React.ComponentProps<typeof Sidebar> & { userType?: "manager" | "tenant" };

export function AppSidebar({ userType,...props }: AppSidebarProps) {

    const navLinks =
      userType === "manager"
        ? [
            { icon: Building, label: "Properties", href: "/managers/properties" },
            {
              icon: FileText,
              label: "Applications",
              href: "/managers/applications",
            },
            { icon: Settings, label: "Settings", href: "/managers/settings" },
          ]
        : [
            { icon: Heart, label: "Favorites", href: "/tenants/favorites" },
            {
              icon: FileText,
              label: "Applications",
              href: "/tenants/applications",
            },
            { icon: Home, label: "Residences", href: "/tenants/residences" },
            { icon: Settings, label: "Settings", href: "/tenants/settings" },
          ];


  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/">
                <Image src="/logo.svg" alt="CozyCorner" width={150} height={50} className="h-6 w-6 object-contain" />
                <span className="text-base font-semibold uppercase">{userType}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navLinks} />
      </SidebarContent>
      {/* <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter> */}
    </Sidebar>
  )
}
