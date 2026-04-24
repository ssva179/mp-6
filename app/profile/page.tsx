import { auth } from "@/auth"
import {Header} from "@/app/profile/Header";

export default async function ProfilePage() {
    //session cookies handled by Auth.js:
    //https://authjs.dev/getting-started/session-management/get-session
    const session = await auth()
    //we get email of the session to look for the corresponding DB item
    //we use the data provided by the session to display user info
    if (!session || !session.user || !session.user.email) {
        return null;
    }

    //{/* getting all styling tools from official tailwindcss.com */}
    return (
        <>
            <Header/>
            <div className="flex flex-col items-center justify-center bg-radial-[at_bottom] from-indigo-200 to-indigo-950">
                <div className="flex flex-col gap-4 w-1/3 h-150 rounded-xl p-5 m-20 items-center bg-indigo-300 shadow-xl">
                    <h1 className="text-2xl font-serif font-bold m-4 text-indigo-900">Your Information</h1>
                    {/*In case there is no porfile pic we just add a pre chosen one*/}
                    <img src={session.user.image || "/profile.svg"} className="w-50 h-50 border-double border-6 border-indigo-900" />
                    {/*getting all the fields to display upon logging in using authjs documentation*/}
                    <p className="text-xl font-serif font-bold m-4 text-indigo-900">Name: {session.user.name}</p>
                    <p className="text-xl font-serif font-bold m-4 text-indigo-900">Email: {session.user.email}</p>
                </div>
            </div>
        </>

    );
}