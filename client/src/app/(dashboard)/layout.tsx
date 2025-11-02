"use client";

import React, { useEffect, useState } from "react";
import { useGetAuthUserQuery } from "@/state/api";
import { usePathname, useRouter } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar"
import { SiteNavbar } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authUser) {
      const userRole = authUser.userRole?.toLowerCase();
      if (
        (userRole === "manager" && pathname.startsWith("/tenants")) ||
        (userRole === "tenant" && pathname.startsWith("/managers"))
      ) {
        router.push(
          userRole === "manager"
            ? "/managers/properties"
            : "/tenants/favorites",
          { scroll: false }
        );
      } else {
        setIsLoading(false);
      }
    }
  }, [authUser, router, pathname]);

  if (authLoading || isLoading) return <>Loading...</>;
  if (!authUser?.userRole) return null;


  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" userType={authUser.userRole.toLowerCase()} />
      <SidebarInset>
        <SiteNavbar user={authUser}/>
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}


// "use client";

// import Navbar from "@/components/Navbar";
// import { SidebarProvider } from "@/components/ui/sidebar";
// import Sidebar from "@/components/AppSidebar";
// import { NAVBAR_HEIGHT } from "@/lib/constants";
// import React, { useEffect, useState } from "react";
// import { useGetAuthUserQuery } from "@/state/api";
// import { usePathname, useRouter } from "next/navigation";

// const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
//   const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
//   const router = useRouter();
//   const pathname = usePathname();
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     if (authUser) {
//       const userRole = authUser.userRole?.toLowerCase();
//       if (
//         (userRole === "manager" && pathname.startsWith("/tenants")) ||
//         (userRole === "tenant" && pathname.startsWith("/managers"))
//       ) {
//         router.push(
//           userRole === "manager"
//             ? "/managers/properties"
//             : "/tenants/favorites",
//           { scroll: false }
//         );
//       } else {
//         setIsLoading(false);
//       }
//     }
//   }, [authUser, router, pathname]);

//   if (authLoading || isLoading) return <>Loading...</>;
//   if (!authUser?.userRole) return null;

//   return (
//     <SidebarProvider>
//       <div className="min-h-screen w-full bg-primary">
//         <Navbar />
//         <div style={{ marginTop: `${NAVBAR_HEIGHT}px` }}>
//           <main className="flex">
//             <Sidebar userType={authUser.userRole.toLowerCase()} />
//             <div className="grow transition-all duration-300">
//               {children}
//             </div>
//           </main>
//         </div>
//       </div>
//     </SidebarProvider>
//   );
// };

// export default DashboardLayout;
