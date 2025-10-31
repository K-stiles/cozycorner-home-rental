"use client";

import { NAVBAR_HEIGHT } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "aws-amplify/auth";
import { Bell, MessageCircle, Plus, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "./kibo-ui/theme-switcher";
import { useTheme } from "next-themes";

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

const Navbar = () => {
  // const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [hasBg, setHasBg] = useState(false);
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();

  const { theme, setTheme } = useTheme()

  // Derive a typed theme value and a typed change handler so values match ThemeSwitcher props
  const typedTheme: "light" | "dark" | "system" | undefined =
    theme === "light" || theme === "dark" || theme === "system"
      ? theme
      : undefined;

  const handleThemeChange = (t: "light" | "dark" | "system") => {
    setTheme(t);
  };

  const isDashboardPage =
    pathname.includes("/managers") || pathname.includes("/tenants");

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  useEffect(() => {
    // Only run this behavior on the landing page (root path)
    if (!pathname || pathname !== "/") {
      setHasBg(false);
      return;
    }

    const heroEl = document.getElementById("hero");
    if (!heroEl) return;

    const onScroll = () => {
      const threshold = Math.max(0, heroEl.offsetHeight - NAVBAR_HEIGHT);
      setHasBg(window.scrollY > threshold);
    };

    // run once to initialize
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navbarClassName = hasBg ? "bg-primary" : "";

  return (
    <div
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-200 ease-in-out",
        navbarClassName
      )}
      style={{ height: `${NAVBAR_HEIGHT}px` }}
    >
      <div className="flex justify-between items-center w-full py-3 px-8 text-white">
        <div className="flex items-center gap-4 md:gap-6">
          {isDashboardPage && (
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
          )}
          <Link
            href="/"
            className="cursor-pointer hover:text-primary"
            scroll={false}
          >
            <div className="flex items-center gap-3">
              <Image
                src="/cozycorner-white.svg"
                alt="Cozy Corner Logo"
                width={24}
                height={24}
                className="w-full h-10"
              />
            </div>
          </Link>
          {isDashboardPage && authUser && (
            <Button
              variant="secondary"
              className="md:ml-4 bg-primary text-primary hover:bg-secondary-500 hover:text-primary"
              onClick={() =>
                router.push(
                  authUser.userRole?.toLowerCase() === "manager"
                    ? "/managers/newproperty"
                    : "/search"
                )
              }
            >
              {authUser.userRole?.toLowerCase() === "manager" ? (
                <>
                  <Plus className="h-4 w-4" />
                  <span className="hidden md:block ml-2">Add New Property</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span className="hidden md:block ml-2">
                    Search Properties
                  </span>
                </>
              )}
            </Button>
          )}
        </div>

        {/* {!isDashboardPage && hasBg && (
          <div className="flex items-center gap-6 font-semibold text-sm uppercase">
            {navLinks.map((link) => (
              <Link href={link.href}>{link.label}</Link>
            ))}
          </div>
        )} */}
        {!isDashboardPage && (
          <div className="flex items-center gap-6 font-semibold text-xs uppercase">
            {navLinks.map((link) => (
              <Link href={link.href}>{link.label}</Link>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <ThemeSwitcher defaultValue="system" onChange={handleThemeChange} value={typedTheme} />
          {authUser ? (
            <>
              {/* <div className="relative hidden md:block">
                <MessageCircle className="w-6 h-6 cursor-pointer text-primary hover:text-primary" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-secondary-700 rounded-full"></span>
              </div>
              <div className="relative hidden md:block">
                <Bell className="w-6 h-6 cursor-pointer text-primary hover:text-primary" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-secondary-700 rounded-full"></span>
              </div> */}

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 focus:outline-none cursor-pointer">
                  <>
                    <Avatar>
                      <AvatarImage src={authUser.userInfo?.image} />
                      <AvatarFallback className="bg-white text-primary font-bebas">
                        {authUser.userRole?.[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-primary hidden md:block">
                      {authUser.userInfo?.name}
                    </p>
                  </>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    className="cursor-pointer  font-semibold "
                    onClick={() =>
                      router.push(
                        authUser.userRole?.toLowerCase() === "manager"
                          ? "/managers/properties"
                          : "/tenants/favorites",
                        { scroll: false }
                      )
                    }
                  >
                    Go to Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() =>
                      router.push(
                        `/${authUser.userRole?.toLowerCase()}s/settings`,
                        { scroll: false }
                      )
                    }
                  >
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/signin">
                <Button className="h-10 w-full">Sign In</Button>
              </Link>
              <Link href="/search">
                <Button variant="secondary" className="h-10 w-full">
                  Browse Rentals
                </Button>
              </Link>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Navbar;
