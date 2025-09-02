
'use client'
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
const Navbar = () => {
    const {user}= useAuth()
    return (
        <div>
            <nav className="flex justify-between bg-blue-500 text-base p-4">
                <div>
                    <p>Logo</p>
                </div>
                <ul className="flex gap-4 ">
                    <li><Link href="/about">about</Link></li>
                    <li><Link href="/contact">contact</Link></li>
                    <li><Link href="/dashboard">dashboard</Link></li>
                    {user?<li><Link href="/login">login</Link></li>:<li><Link href="/signup">signup</Link></li> }
                    
                </ul>
            </nav>
        </div>
    );
};

export default Navbar;