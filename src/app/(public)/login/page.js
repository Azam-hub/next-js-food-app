"use client";

import Image from 'next/image'
import React, { useState } from 'react'

function Login() {
    const [loginForm, setLoginForm] = useState(true)
    return (
        // <div>Login</div>
        <div className="w-[90vw] mx-auto pb-10">
            <div className="relative w-fit mx-auto flex border border-black rounded-full my-10">
                <div className="btn-bg bg-black h-full w-[50%] rounded-full absolute left-0 top-0 z-0 transition-all duration-300"  style={{transform: loginForm ? "translateX(0)" : "translateX(100%)"}}></div>
                <button className="rounded-full py-3 max-[425px]:w-32 w-40 block text-white relative z-10" style={{color: loginForm ? "white" : "black"}} onClick={()=>setLoginForm(true)}>Login</button>
                <button className="rounded-full py-3 max-[425px]:w-32 w-40 block text-black relative z-10" style={{color: loginForm ? "black" : "white"}} onClick={()=>setLoginForm(false)}>Signup</button>
            </div>
            <div className="mt-6">
                <div className="flex md:flex-row flex-col md:gap-6 gap-16">
                    <div className="basis-[55%]  ">
                        <form className="login-form space-y-4 md:space-y-6 " style={{display: loginForm ? "block" : "none"}} method="POST">
                            <h2 className="heading text-3xl font-bold">Login</h2>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                                <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your Email" required="" />
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" />
                            </div>
                            
                            <button type="submit" name="login_submit" className="px-9 btn">Login</button>
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Don't have an account yet? <a href="#" className="signup-btn font-medium text-blue-600 hover:underline dark:text-blue-500" onClick={()=>setLoginForm(false)}>Sign up</a>
                            </p>
                        </form>
                        <form className="signup-form space-y-4 md:space-y-6 " style={{display: loginForm ? "none" : "block"}} method="POST">
                            <h2 className="heading text-3xl font-bold">Signup</h2>
                            <div>
                                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
                                <input type="text" name="name" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your Name" required="" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                                <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your Email" required="" />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone</label>
                                <input type="number" name="phone" id="phone" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your Phone" required="" />
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                <div className="relative">
                                    <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" />
                                        <i className="fa-regular fa-eye cursor-pointer text-xl absolute right-4 top-[50%] translate-y-[-50%]"></i>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Password</label>
                                <div className="relative">
                                    <input type="password" name="confirm_password" id="confirm-password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" />
                                        <i className="fa-regular fa-eye cursor-pointer text-xl absolute right-4 top-[50%] translate-y-[-50%]"></i>
                                </div>
                            </div>
                            <button type="submit" name="signup_submit" className="px-9 btn">Signup</button>
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Already have an account? <a href="#" className="login-btn font-medium text-blue-600 hover:underline dark:text-blue-500" onClick={()=>setLoginForm(true)}>Login</a>
                            </p>
                        </form>
                    </div>
                    <div className="basis-[45%] flex justify-center items-center">
                        <Image src="/assets/img/public/login/login.png" width={200} height={300} className="lg:w-80 w-64" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login