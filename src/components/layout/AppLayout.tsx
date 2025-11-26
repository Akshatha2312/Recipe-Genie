"use client";

import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Bookmark, ChefHat, Home as HomeIcon, Globe, Scale } from 'lucide-react';
import { Header } from './Header';
import { usePathname } from 'next/navigation';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="h-6 w-6" />
            </div>
            <span className="font-headline text-lg font-bold group-data-[collapsible=icon]:hidden">
              Recipe Genie
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive('/')}
                tooltip={{ children: 'Home' }}
              >
                <Link href="/">
                  <HomeIcon />
                  <span className="group-data-[collapsible=icon]:hidden">Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive('/ingredient-calculator')}
                tooltip={{ children: 'Ingredient Calculator' }}
              >
                <Link href="/ingredient-calculator">
                  <Scale />
                  <span className="group-data-[collapsible=icon]:hidden">
                    Ingredient Calculator
                  </span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive('/world-dishes')}
                tooltip={{ children: 'World Dishes' }}
              >
                <Link href="/world-dishes">
                  <Globe />
                  <span className="group-data-[collapsible=icon]:hidden">World Dishes</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive('/saved-recipes')}
                tooltip={{ children: 'Saved Recipes' }}
              >
                <Link href="/saved-recipes">
                  <Bookmark />
                  <span className="group-data-[collapsible=icon]:hidden">Saved Recipes</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
