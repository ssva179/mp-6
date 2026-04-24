"use client"
import { signOut } from "next-auth/react"

export function Header() {
    //sends user back to login we dont need to persist
    //sign in structure from next-auth docs:
    //https://next-auth.js.org/getting-started/client
    return (
        <div className="h-25 bg-indigo-950 border-double border-b-4 border-indigo-300">
            {/* getting all styling tools from official tailwindcss.com */}
            <button className = "font-bold text-3xl p-7.5 font-serif text-indigo-300"
                    onClick={() => signOut({ callbackUrl: "/"})}>CS391 AUTH</button>
        </div>
    )
}

