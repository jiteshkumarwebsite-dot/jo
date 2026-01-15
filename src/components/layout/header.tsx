"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Upload, Settings } from "lucide-react";
import { Logo } from "@/components/logo";
import { UploadDialog } from "@/components/upload-dialog";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'avatar-1');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        <div className="hidden md:block">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="relative flex-1 max-w-sm ml-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search videos..." className="pl-10" />
          </div>
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
                <span className="sr-only">Settings</span>
            </Button>
            <UploadDialog>
              <Button variant="ghost">
                <Upload className="h-5 w-5" />
                <span className="ml-2 hidden md:inline">Upload</span>
              </Button>
            </UploadDialog>
            <Link href="/profile">
              <Avatar className="h-9 w-9">
                <AvatarImage src={userAvatar?.imageUrl} alt="User avatar" />
                <AvatarFallback>SG</AvatarFallback>
              </Avatar>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
