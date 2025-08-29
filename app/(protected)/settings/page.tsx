"use client";

import { logout } from "@/actions/logout";
import { Card } from "@/components/ui/card";
//import { useCurrentUser } from "@/hooks/use-current-user";


export default function SettingsPage(){
   // const user = useCurrentUser();     //in server component we use nextauth() and this comes from the hook we created in hooks/use-current-user.ts
    //this useCurrentUser hook we can use anywhere we need to quickly need user data in a client component.

    const onClick = () =>{
        logout();
    };


    return <Card className="w-20 h-10">
          <button onClick={onClick}>Sign out</button>
        </Card>
}