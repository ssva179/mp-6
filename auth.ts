//Following OAuth with Github from lecture 18
import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"

export const { handlers, auth } = NextAuth({
    providers: [GitHub],
})