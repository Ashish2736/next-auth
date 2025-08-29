import NextAuth  from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import authConfig from "./auth.config"
import db from "@/lib/db";
import { getUserByID } from "@/data/user";
 

export const { auth, handlers, signIn, signOut } = NextAuth({
  pages:{
    signIn:"/auth/login",
    error:"/auth/error",
  },
  events:{
   async linkAccount({ user }){
      await db.user.update({
        where:{
          id:user.id
        },
        data:{
          emailVerified: new Date()
        },
      });
    }
  },
  callbacks: {
  
    async signIn({ user, account}){

  //Allow OAuth without email verification

 if(account?.provider !== "credentials") return true;

 if (!user.id) {
    return false; // or throw new Error("User ID is missing");
  }

 const existingUser = await getUserByID(user.id);
  //prevent sign in without email verification
 if(!existingUser?.emailVerified) return false;

 //TODO: add 2fa check

      return true;
    },

    async session({token, session}){
     if(token.sub && session.user){
        session.user.id  = token.sub;
     }


   if(token.role && session.user){
    session.user.role = token.role ;

   }

      return session;

    },
    async jwt({ token }){
      if(!token.sub) return token;

      const existingUser = await getUserByID(token.sub);

      if(!existingUser) return token;

      token.role = existingUser.role;
      return token;
    }
  },
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  ...authConfig,
})