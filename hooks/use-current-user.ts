//this hook is written because everytime we neeed a user we dont need to do session.data?.user
//and this hook is used in setting/page.tsx



import { useSession } from "next-auth/react";

export const useCurrentUser = () => {
    const session = useSession();

    return session.data?.user;
}