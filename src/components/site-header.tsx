"use client";

import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import Navbar from "./Navbar"
import { NavUser } from "./nav-user"
import { useTheme } from "next-themes"
import { ThemeSwitcher } from "./kibo-ui/theme-switcher"
import { cn } from "@/lib/utils";

export function SiteNavbar({user}:{user: User}) {
    const { theme, setTheme } = useTheme()
  
    // Derive a typed theme value and a typed change handler so values match ThemeSwitcher props
    const typedTheme: "light" | "dark" | "system" | undefined =
      theme === "light" || theme === "dark" || theme === "system"
        ? theme
        : undefined;
  
    const handleThemeChange = (t: "light" | "dark" | "system") => {
      setTheme(t);
    };

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />



         <div className="ml-auto flex items-center gap-2">
            <ThemeSwitcher defaultValue="system" onChange={handleThemeChange} value={typedTheme} className={cn(buttonVariants({variant: "ghost"}),"h-9 rounded-lg ring-0 shadow-none")}/>
          <NavUser user={user} />
         </div>
      </div>
    </header>
  )
}

