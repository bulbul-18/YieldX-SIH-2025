"use client";

import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconTerminal2,
  IconNewSection,
  IconExchange,
  IconLogin,
  IconUserPlus,
  IconAlien
} from "@tabler/icons-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { Button } from "../ui/button";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {

   const { setLanguage, t } = useLanguage();
  
    const handleLanguageChange = (lang: string) => {
      setLanguage(lang as 'en' | 'hi' | 'pa');
    };


  const links = [
    {
      title: "Home",
      icon: <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/",
    },
    {
      title: "Dashboard",
      icon: <IconTerminal2 className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/dashboard",
    },
    {
      title: "Input",
      icon: <IconNewSection className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/input",
    },
    {
      title: "Kisan AI",
      icon: <IconAlien className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/kisan-ai",
    },
    {
      title: "Login In",
      icon: <IconLogin className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/login",
    },
    {
      title: "Sign Up",
      icon: <IconUserPlus className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "/signup",
    }
  ];

  return (
    <div className="fixed top-6 left-0 right-0 flex justify-center z-50">
<div className="absolute right-4 top-0 cursor-pointer gap-2 flex items-center ">

 <DropdownMenu >
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="bg-transparent text-white hover:bg-white/10 hover:text-white border-0 ">
                <Globe className="h-4 w-4" />
                <span className="sr-only">Toggle language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-black/90 backdrop-blur-md gap-2 flex flex-col " >
              <DropdownMenuItem className=" hover:bg-green-900/90" onSelect={() => handleLanguageChange('en')}>English</DropdownMenuItem>
              <DropdownMenuItem className=" hover:bg-green-900/90" onSelect={() => handleLanguageChange('hi')}>हिन्दी (Hindi)</DropdownMenuItem>
              <DropdownMenuItem className=" hover:bg-green-900/90" onSelect={() => handleLanguageChange('pa')}>ਪੰਜਾਬੀ (Punjabi)</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
</div>

      <FloatingDock items={links} mobileClassName="translate-y-20" />
    </div>
  );
}
