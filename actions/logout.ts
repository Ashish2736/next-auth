"use server";

import { signOut } from "@/auth";

export const logout = async () => {
 //some server stuff before loggin out the user. Eg:removing the user, clearing the details etc.
 await signOut();
}