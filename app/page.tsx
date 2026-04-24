"use client"
import { signIn } from "next-auth/react"
import {Header} from "@/app/profile/Header";
export default function Login() {
    //{/* getting all styling tools from official tailwindcss.com */}
    return (
        <>
            <Header />
            {/* getting all styling tools from official tailwindcss.com */}
            <div className="flex flex-col items-center justify-center bg-radial-[at_bottom] from-indigo-200 to-indigo-950 min-h-screen">
                <div className="mt-6 w-1/3 h-125 border-solid border-indigo-950 shadow-xl shadow-indigo-950 bg-indigo-300 opacity-90 rounded-lg">
                    <h2 className="flex flex-col items-center mt-20 font-serif font-semibold text-indigo-900 text-2xl text-center"> OAuth Application</h2>
                    <div className="flex flex-col gap-10 items-center mt-10">
                        <img src="/github-logo.png" className="w-20 h-20"/>
                        <button
                            className="bg-indigo-950 text-indigo-200 font-semibold p-2 m-2 rounded-lg shadow-lg border border-indigo-900 hover:bg-indigo-600 transition"
                            //sends user to page that displays basic info
                            //sign in structure from next-auth docs:
                            //https://next-auth.js.org/getting-started/client
                            onClick={() => signIn("github", {callbackUrl:"/profile" })}>
                            Sign in with GitHub
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}