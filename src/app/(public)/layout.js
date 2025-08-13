"use client"
import "./globals.css"
import { Typography } from "@mui/material";
import { FaCartShopping, FaFacebook, FaInstagram, FaMagnifyingGlass, FaRegCircleUser, FaTwitter } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

function Layout({ children }) {
    const [isSearchActive, setIsSearchActive] = useState(false)
    const [isMenuActive, setIsMenuActive] = useState(false)

    // useEffect(() => {
    //     if (isSearchActive) {
    //         console.log("active");
            
    //     } else {
    //         console.log("not active");
    //     }
    // }, [isSearchActive])



    return (
        // <div className="flex flex-col justify-between min-h-screen">
        <div>
            {/* Public layout */}

            {/* placeholder */}
            <div>
                <div className="w-full h-[65px]"></div>
                <header className="fixed left-0 top-0 z-10 w-full bg-white py-3 px-10  shadow-[0px_10px_20px_2px_#ebebeb]">
                    <div className="flex justify-between">
                        <div className="basis-[10%] flex items-center justify-start">
                            <Image src="/assets/img/logo.png" width={300} height={100} alt="Logo" />
                        </div>
                        <nav className="basis-[80%] flex items-center justify-center ">
                            <Link href="/" className="py-2 px-4 rounded-md hover:bg-red-50">Home</Link>
                            <Link href="/explore" className="py-2 px-4 rounded-md hover:bg-red-50">Explore</Link>
                            {/* <Link href="#" className="py-2 px-4 rounded-md hover:bg-red-50">Food</Link> */}
                            <Link href="/about" className="py-2 px-4 rounded-md hover:bg-red-50">About</Link>
                            <Link href="/contact" className="py-2 px-4 rounded-md hover:bg-red-50">Contact</Link>
                        </nav>
                        <div className="basis-[10%] flex items-center justify-end gap-6 *:text-[21px] relative">
                            <Link href="/login" className="btn !text-base">Login</Link>
                            <FaMagnifyingGlass className="cursor-pointer" onClick={()=>setIsSearchActive(!isSearchActive)} />
                            <Link href="/cart">
                                <FaCartShopping />
                            </Link>
                            <FaRegCircleUser onClick={()=>setIsMenuActive(!isMenuActive)} />
                            <div id="dropdownInformation"
                                className="z-10 absolute right-0 top-[100%] bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 dark:divide-gray-600"
                                style={{ display: isMenuActive ? "block" : "none" }}>
                                <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                                    <div>Azam</div>
                                    <div className="font-medium truncate">azam78454@gmail.com</div>
                                </div>
                                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownInformationButton">
                                    <li>
                                        <Link href="#"
                                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Profile</Link>
                                    </li>
                                    <li>
                                        <Link href="#"
                                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Orders</Link>
                                    </li>
                                    <li>
                                        <Link href="#"
                                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Addresses</Link>
                                    </li>
                                </ul>
                                <div className="py-2">
                                    <Link href="#"
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Sign
                                        out</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 relative" style={{ display: isSearchActive ? "block" : "none" }}>
                        <FaMagnifyingGlass className="absolute top-1/2 -translate-y-1/2 left-3" />
                        <input type="text" className="border border-gray-400 rounded-lg pl-10 pr-3 py-2 w-full" placeholder="Search..." />
                    </div>
                </header>
            </div>

            {children}
            
            <footer className="bg-gray-200 ">
                <div className="flex gap-6 w-[95%] mx-auto py-8">
                    <div className="basis-1/4">
                        <Typography variant="h6" className="text-[22px] font-semibold mb-2">Foodie Hub</Typography>
                        <Typography variant="body1" className=" text-gray-700" >Delivering fresh, delicious meals to your doorstep, anytime, anywhere</Typography>
                    </div>
                    <div className="basis-1/4 ">
                        <Typography variant="h6" className="text-[22px] font-semibold mb-2">Quick Links</Typography>
                        <div className="flex flex-col gap-2">
                            <Link href="/" className="underline text-gray-700">Home</Link>
                            <Link href="/explore" className="underline text-gray-700">Explore</Link>
                            <Link href="/about" className="underline text-gray-700">About</Link>
                            <Link href="/contact" className="underline text-gray-700">Contact</Link>
                        </div>
                    </div>
                    <div className="basis-1/4">
                        <Typography variant="h6" className="text-[22px] font-semibold mb-2">Contact Information</Typography>
                        <Typography variant="body1" className=" text-gray-700">Landhi 1, Karachi, Pakistan</Typography>
                        <Typography variant="body1" className=" text-gray-700">+92 310 1120402</Typography>
                        <Typography variant="body1" className=" text-gray-700">azam78454@gmail.com</Typography>

                    </div>
                    <div className="basis-1/4">
                        <Typography variant="h6" className="text-[22px] font-semibold mb-2">Follow Us!</Typography>
                        <div className="flex gap-3">
                            <Link href="#"><FaFacebook className="text-xl" /></Link>
                            <Link href="#"><FaInstagram className="text-xl" /></Link>
                            <Link href="#"><FaTwitter className="text-xl" /></Link>
                        </div>

                    </div>
                </div>
                <div className="border-t border-gray-600 text-center py-5">
                    Copyright © 2023 All rights reserved | Designed and Developed by Muhammad Azam
                </div>
            </footer>
        </div>
    )
}

export default Layout