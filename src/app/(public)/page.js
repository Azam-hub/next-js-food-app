"use client"

import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa6";

import { Rubik_Vinyl } from "next/font/google";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Rating, Typography } from "@mui/material";

import RestaurantCard from "./_components/RestaurantCard";
import ProductCard from "./_components/ProductCard";


const rubikVinyl = Rubik_Vinyl({
    variable: "--font-rubikVinyl",
    weight: ['400'],
    style: ['normal'],
    subsets: ["latin"],
});

export default function Home() {

    const rotatingImgRef = useRef(null);
    const burgerImgRef = useRef(null);
    const textRef = useRef(null);
    const btnRef = useRef(null);
    const shapesRef = useRef([]);

    useEffect(() => {
        const targetPosition = burgerImgRef.current.getBoundingClientRect();
        const startPosition = rotatingImgRef.current.getBoundingClientRect();

        // Calculate the distance to move
        const deltaX = targetPosition.left - startPosition.left;

        const tl = gsap.timeline()
        tl.to(
            rotatingImgRef.current,
            { x: deltaX - 140, rotate: 360, duration: 2, ease: 'power1.inOut' }
        ).to(
            rotatingImgRef.current,
            { scale: 0 }
        ).to(
            burgerImgRef.current,
            { scale: 1, rotate: 20 }
        ).to(
            shapesRef.current,
            { opacity: 1 }
        ).fromTo(
            textRef.current,
            { y: 30 },
            { opacity: 1, y: 0 },
            "<"
        ).fromTo(
            btnRef.current,
            { y: 30 },
            { opacity: 1, y: 0 }
        );
    }, []);

    return (
        <>
            

        {/* Banner */}
        <div className="relative bg-gray-100 min-h-[500px] flex items-center justify-evenly">
            <Image src="/assets/img/public/home/burger_rotating_pic.png" ref={rotatingImgRef} width={300} height={100} className="absolute left-0" alt="Rotating Burger Pic" />
            <div className="">
                <h1 ref={textRef} className={`${rubikVinyl.className} opacity-0  tracking-wider text-5xl leading-[54px] font-bold w-[40vw]`}>Craving Something Delicious? We Deliver Happiness to Your Doorstep!</h1>
                <button ref={btnRef} className="opacity-0  btn mt-4">Order Now!</button>
            </div>
            <div className="relative">
                {/* Triangle */}
                <div ref={el => shapesRef.current[0] = el} className="opacity-0 absolute -top-5 right-12 w-0 h-0 rotate-45 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[70px] border-black"></div>
                {/* Square */}
                <div ref={el => shapesRef.current[1] = el} className="opacity-0 absolute top-12 left-12 w-16 h-16 bg-red-200 -rotate-12"></div>
                {/* Rectangle */}
                <div ref={el => shapesRef.current[2] = el} className="opacity-0 absolute bottom-0 right-0 w-24 h-16 bg-blue-200 rotate-12"></div>
                {/* Circle */}
                <div ref={el => shapesRef.current[3] = el} className="opacity-0 absolute -bottom-4 left-8 w-16 h-16 rounded-full bg-green-200"></div>

                <Image src="/assets/img/public/home/burger_pic.png" ref={burgerImgRef} width={500} height={100} className="transform scale-0 " alt="Picture of the author" />
            </div>
        </div>

        <div className="w-[90%] mx-auto">
            <div className="my-14">
                <Typography variant="h4" className="heading" >Restaurants Near You</Typography>
                <div className="flex gap-5 ">
                    <RestaurantCard 
                    link={"#"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica" 
                    rating={2.5} 
                    />
                    <RestaurantCard 
                    link={"#"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica" 
                    rating={2.5} 
                    />
                    <RestaurantCard 
                    link={"#"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica" 
                    rating={2.5} 
                    />
                    <RestaurantCard 
                    link={"#"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica" 
                    rating={2.5} 
                    />
                </div>
            </div>
            <div className="my-14">
                <Typography variant="h4" className="heading" >Deals</Typography>
                <div className="flex gap-5 w-fit mx-auto">

                    <ProductCard 
                    id={1}
                    layout={"horizontal"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    cuttedPrice={600}
                    rating={2.5} 
                    />

                    <ProductCard 
                    id={2}
                    layout={"horizontal"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    cuttedPrice={600}
                    rating={2.5} 
                    />
                </div>
            </div>
            <div className="my-14">
                {/* <h3>Restaurants Near You</h3> */}
                <Typography variant="h4" className="heading" >Hot Items</Typography>
                <div className="flex gap-5 ">
                    <ProductCard 
                    id={2}
                    layout={"vertical"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    rating={2.5} 
                    />

                    <ProductCard 
                    id={2}
                    layout={"vertical"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    cuttedPrice={600}
                    rating={2.5} 
                    />

                    <ProductCard 
                    id={2}
                    layout={"vertical"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    rating={2.5} 
                    />

                    <ProductCard 
                    id={2}
                    layout={"vertical"}
                    image="/assets/img/public/home/restaurant.jpg" 
                    title="Party Fast Food" 
                    description="with over 6,000 species, ranging across all continents except Antarctica" 
                    price={500}
                    rating={2.5} 
                    />

                </div>
            </div>
            <div className="my-14">
                {/* <h3>Restaurants Near You</h3> */}
                <Typography variant="h4" className="heading" >What Our Customer Says</Typography>
                <div className="flex gap-5 ">
                    <div className="card p-5 flex flex-col gap-2">
                        <div className="self-center">
                            <FaQuoteLeft className="text-5xl" />
                        </div>
                        <div className="self-center">
                            <Rating name="read-only" size="large" value={2} readOnly />
                        </div>
                        <div className="w-[80%] mx-auto">
                            <Typography 
                            variant="body1" 
                            sx={{fontStyle: "italic", textAlign: "center", color: "#616161"}}><q>Lizards  are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</q></Typography>
                        </div>
                        <div className="self-center flex items-center ">
                            <Typography variant="body2" className="italic" >By: </Typography>
                            <Image src="/assets/img/user.png" width={30} height={30} className="rounded-full mx-2" alt="User Pic" />
                            <Typography variant="body1" className="font-bold">John Doe</Typography>
                        </div>
                    </div>
                    <div className="card p-5 flex flex-col gap-2">
                        <div className="self-center">
                            <FaQuoteLeft className="text-5xl" />
                        </div>
                        <div className="self-center">
                            <Rating name="read-only" size="large" value={2} readOnly />
                        </div>
                        <div className="w-[80%] mx-auto">
                            <Typography 
                            variant="body1" 
                            sx={{fontStyle: "italic", textAlign: "center", color: "#616161"}}><q>Lizards  are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</q></Typography>
                        </div>
                        <div className="self-center flex items-center ">
                            <Typography variant="body2" className="italic" >By: </Typography>
                            <Image src="/assets/img/user.png" width={30} height={30} className="rounded-full mx-2" alt="User Pic" />
                            <Typography variant="body1" className="font-bold">John Doe</Typography>
                        </div>
                    </div>
                    
                    
                </div>
            </div>
            <div className="my-16">
                {/* <h3>Restaurants Near You</h3> */}
                {/* <Typography variant="h4" className="heading" >What Our Customer Says</Typography> */}
                <div className="flex gap-5">
                    <div className="basis-1/4 flex flex-col items-center border-2 rounded-xl p-5">
                        <Image src="/assets/img/public/home/24-hours-support.png" width={60} height={100} alt="Restaurant Pic" />
                        <Typography variant="h6" className="font-bold mt-3" >Online Support</Typography>
                        <Typography variant="body2" >24/7 assistance for all your queries.</Typography>
                    </div>
                    <div className="basis-1/4 flex flex-col items-center border-2 rounded-xl p-5">
                        <Image src="/assets/img/public/home/money-back.png" width={60} height={100} alt="Restaurant Pic" />
                        <Typography variant="h6" className="font-bold mt-3" >Money Back Guarantee</Typography>
                        <Typography variant="body2" >Full refund if not completely satisfied.</Typography>
                    </div>
                    <div className="basis-1/4 flex flex-col items-center border-2 rounded-xl p-5">
                        <Image src="/assets/img/public/home/security-payment.png" width={60} height={100} alt="Restaurant Pic" />
                        <Typography variant="h6" className="font-bold mt-3" >Secure Payment</Typography>
                        <Typography variant="body2" >Safe and encrypted transactions every time.</Typography>
                    </div>
                    <div className="basis-1/4 flex flex-col items-center border-2 rounded-xl p-5">
                        <Image src="/assets/img/public/home/shipped.png" width={60} height={100} alt="Restaurant Pic" />
                        <Typography variant="h6" className="font-bold mt-3" >Fast & Free Delivery</Typography>
                        <Typography variant="body2" >Quick shipping without any extra charges.</Typography>
                    </div>
                </div>
            </div>
        </div>

            

        </>
    );
}
