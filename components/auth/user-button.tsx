"use client";

import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/components/ui/avatar";

import { User } from 'lucide-react';
import { useCurrentUser } from "@/hooks/use-current-user";
import { LogoutButton } from "@/components/auth/logout-button";
import { LogOut } from 'lucide-react';
import { signIn } from "next-auth/react";

export const UserButton = () => {

    const user = useCurrentUser();  //since this component is a client component so we can use this hook.

    return <DropdownMenu>
        <DropdownMenuTrigger>
            <Avatar>
                <AvatarImage  src={user?.image || ""}/>
                <AvatarFallback className="bg-black">
                    <User className="text-white" />
                </AvatarFallback>
            </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-40 align-end">
            {user ? (
          <LogoutButton>
            <DropdownMenuItem>
                <LogOut className="h-4 w-4 mr-2"/>
                Logout
            </DropdownMenuItem>
          </LogoutButton>
            ) : (
            <DropdownMenuItem onClick={() => signIn()}>
          <User className="h-4 w-4 mr-2" />
              Login
          </DropdownMenuItem>
      )}
        </DropdownMenuContent>
    </DropdownMenu>
}