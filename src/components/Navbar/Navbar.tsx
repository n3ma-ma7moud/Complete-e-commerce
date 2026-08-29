"use client"

import Link from "next/link";
import React from 'react'
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ShoppingCartIcon, UserIcon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";


export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const navLinks = [
    { name: "Products", href: "/products" },
    { name: "Brands", href: "/brands" },
    { name: "Categories", href: "/categories" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && pathname !== "/") return false;
    return pathname === path || pathname.startsWith(path + "/");
  };

  return <>
    <nav className="bg-white shadow py-4 sticky top-0 z-50">
      <div className="container mx-auto px-6 font-semibold flex flex-col md:flex-row items-start md:items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          <Link href={'/'}>ShopMart</Link>
        </h2>
        <div className="">
          <NavigationMenu>
            <NavigationMenuList className="gap-6">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink
                      asChild
                      active={active}
                      className={cn(
                        "px-4 py-2 rounded-lg transition-all duration-300",
                        active
                          ? "bg-red-50 text-[#B43C36]"
                          : "text-gray-700 hover:bg-gray-50 hover:text-red-600"
                      )}
                    >
                      <Link href={link.href}>
                        {link.name}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex items-center gap-4">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hover:text-red-600 transition-colors p-1 flex items-center gap-2">
                    <UserIcon className="size-6 text-black" />
                    {user && <span className="text-xs font-bold text-gray-500 hidden sm:inline">Hi, {user.name.split(' ')[0]}</span>}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-bold text-gray-400 text-[10px] uppercase tracking-widest px-4 py-3">Account Settings</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    {user ? (
                      <>
                        <Link href={'/my-account'}>
                          <DropdownMenuItem className="cursor-pointer py-3 px-4 font-bold text-sm">My Account</DropdownMenuItem>
                        </Link>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={logout}
                          className="cursor-pointer py-3 px-4 text-red-600 font-bold text-sm hover:bg-red-50"
                        >
                          Logout
                        </DropdownMenuItem>
                      </>
                    ) : (
                      <>
                        <Link href={'/login'}>
                          <DropdownMenuItem className="cursor-pointer py-3 px-4 font-bold text-sm">Login</DropdownMenuItem>
                        </Link>
                        <Link href={'/register'}>
                          <DropdownMenuItem className="cursor-pointer py-3 px-4 font-bold text-sm">Register</DropdownMenuItem>
                        </Link>
                      </>
                    )}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/cart" className="relative group p-1 block">
                    <ShoppingCartIcon className="size-6 text-black group-hover:text-red-600 transition-colors" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-[#B43C36] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  </>
}
