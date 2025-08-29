"use server";

import * as z from "zod";
import { RegisterSchema } from "@/schemas";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { getUserByEmail } from "@/data/user";
import { generateVerificationToken } from "@/lib/tokens";
import { sendVerificationEmail } from "@/lib/mail";

export const register = async(values: z.infer<typeof RegisterSchema>) => {
    const validatedFields = RegisterSchema.safeParse(values);

    if(!validatedFields.success){
      return {error: "Invalid fields!"};
    }

    const { email, password, name } = validatedFields.data;
     const emailLower = email.toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await getUserByEmail(emailLower);  //imported from root/user.ts

    if(existingUser){
        return {
            error:"Email already in use!"
        };
    }

    await db.user.create({
        data:{
            name,
            email:emailLower,
            password:hashedPassword,
        },
    });

   const verificationToken = await generateVerificationToken(email);  //this generates new verification token using the (email) the user used to register

  await sendVerificationEmail(      //Then we send verification token to that email
    verificationToken.email,
    verificationToken.token,
)
    return {success: "Confirmation email sent!"};
};



// when user registers using the register server action 