

import { auth } from "@/auth";



export const currentUser = async ()=>{      //this can be used in server components,server actions and api routes.
    const session = await auth();

    return session?.user;
}

export const currentRole = async ()=>{
    const session = await auth();

    return session?.user?.role;
}

