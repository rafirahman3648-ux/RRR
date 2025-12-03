"use client";
import React from "react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";
import { Settings2Icon, Video, Videotape, WalletCards, LampFloorIcon } from "lucide-react";
import { usePathname } from "next/navigation";

const MenuOption = [
  {
    title: "Dashboard",
    icon: LampFloorIcon,
    path: "/workspace",
  },
  {
    title: "Create Ad",
    icon: Video,
    path: "/workspace/create-ad",
  },
  {
    title: "My-Videos",
    icon: Videotape,
    path: "/workspace/my-videos",
  },
  {
    title: "Billing",
    icon: WalletCards,
    path: "/workspace/billing",
  },
  {
    title: "Settings",
    icon: Settings2Icon,
    path: "/workspace/settings",
  },
];

const AppSidebar = () => {
  const pathname = usePathname();
  console.log(pathname);

  return (
    <Sidebar>
      <SidebarHeader className="flex items-center gap-1 p-4 border-b">
        <img
          src="/A.png"
          alt="Logo"
          width={40}
          height={80}
        />
        <span className="font-bold text-lg">Butterfly</span>
      </SidebarHeader>

      <hr />

      <SidebarContent>
        <SidebarGroup>
          <Button className="mt-5 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition duration-300 ease-in-out">
            + Create New Video
          </Button>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {MenuOption.map((menu, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild className={'p-5 gap-4'}>
                    <a
                      href={menu.path}
                      className={`flex items-center gap-4 p-4 text-[18px] rounded-md 
                        ${
                          pathname === menu.path
                            ? "bg-blue-100 text-blue-600 font-semibold"
                            : "text-gray-700"
                        }`}
                    >
                      <menu.icon className="h-6 w-6" />
                      <span>{menu.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
};

export default AppSidebar;
