// import { auth } from "@/auth";

import { UserInfo } from "@/components/user-info";
import { currentUser } from "@/lib/auth";

export default async function ServerPage(){

  const user = await currentUser();

   // const session  = await auth(); to get user in server action ni ta
  //so we dont have to do session?.user in every server actions/components we will define common component which is in lib/auth.ts as we did with the client component.
    return (
        <UserInfo label="Server Component" user={user}/>
    );
}