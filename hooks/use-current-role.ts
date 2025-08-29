

import { useSession } from "next-auth/react";


export const useCurrentRole = () => {           //these hoooks can be used in all client side.
    const session = useSession();

    return session.data?.user?.role;
}