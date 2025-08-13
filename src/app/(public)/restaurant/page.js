'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import ProductCard from '../_components/ProductCard'
import { Box, FormControl, InputLabel, MenuItem, Rating, Select, Typography } from '@mui/material'
import { IoFilter } from 'react-icons/io5'
import { FaCalendarAlt } from 'react-icons/fa'

function Restaurant() {
    const [dishesFilter, setDishesFilter] = useState("");
    const handleRating = (e)=>{
        // console.log(e.target.value)
    }
    return (
        <div className="">
            <Image src="/assets/img/public/restaurant/banner.jpg" width={900} className="w-full h-60 object-cover hover:object-contain" height={100} alt="Logo" />

            <div className="w-[90%] mx-auto">
                <div className="flex bg-gray-200 p-5 rounded-lg my-10 ">
                    <div>
                        <Typography variant="h4" className="text-center font-bold mb-4">Fast Food</Typography>

                        <div className="">
                            <Typography variant="body1"><b>Type of cuisine:</b> Italian, Chinese</Typography>
                            <Typography variant="body1"><b>Rating:</b> <Rating name="half-rating" className="relative top-1.5" defaultValue={2} precision={0.5} readOnly /></Typography>
                            
                            <Typography variant="body1" className="mt-1.5"><b>Description:</b> Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</Typography>
                        </div>

                        <div className="mt-3 flex gap-2">
                            <button className="btn">Book a Table</button>
                            <button className="btn">Call Restaurant</button>
                        </div>
                    </div>
                    <div>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d716.1587370568059!2d67.19961946086123!3d24.84531370748306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb3309ae642da0d%3A0x84432a17861d8791!2sParty%20fast%20food%20Bar%20Be%20Q%20pizza%20Karhai%20and%20ice%20cream%20palour!5e0!3m2!1sen!2s!4v1737499847683!5m2!1sen!2s" 
                        width="600" height="300"  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
                <div className="my-10 flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                        <Typography variant="h4" className="heading">Main Course</Typography>
                        <Box sx={{ minWidth: 150 }}>
                            <FormControl fullWidth>
                                <InputLabel id="filter-label" className="flex items-center gap-2 p-0"><IoFilter /> Filter By</InputLabel>
                                <Select
                                    labelId="filter-label"
                                    id="filter-select"
                                    value={dishesFilter}
                                    onChange={(e) => setDishesFilter(e.target.value)}
                                    label="\t Filter By"
                                >
                                    <MenuItem value="price">Price</MenuItem>
                                    <MenuItem value="rating">Rating</MenuItem>
                                    <MenuItem value="popularity">Popularity</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            // cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />

                    </div>
                    <button className="btn self-center mt-6">View all dishes</button>
                </div>
                <div className="my-10 flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                        <Typography variant="h4" className="heading">Beverages</Typography>
                        <Box sx={{ minWidth: 150 }}>
                            <FormControl fullWidth>
                                <InputLabel id="filter-label" className="flex items-center gap-2 p-0"><IoFilter /> Filter By</InputLabel>
                                <Select
                                    labelId="filter-label"
                                    id="filter-select"
                                    value={dishesFilter}
                                    onChange={(e) => setDishesFilter(e.target.value)}
                                    label="\t Filter By"
                                >
                                    <MenuItem value="price">Price</MenuItem>
                                    <MenuItem value="rating">Rating</MenuItem>
                                    <MenuItem value="popularity">Popularity</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            // cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />

                    </div>
                    <button className="btn self-center mt-6">View all dishes</button>
                </div>
                <div className="my-10 flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                        <Typography variant="h4" className="heading">Extras</Typography>
                        <Box sx={{ minWidth: 150 }}>
                            <FormControl fullWidth>
                                <InputLabel id="filter-label" className="flex items-center gap-2 p-0"><IoFilter /> Filter By</InputLabel>
                                <Select
                                    labelId="filter-label"
                                    id="filter-select"
                                    value={dishesFilter}
                                    onChange={(e) => setDishesFilter(e.target.value)}
                                    label="\t Filter By"
                                >
                                    <MenuItem value="price">Price</MenuItem>
                                    <MenuItem value="rating">Rating</MenuItem>
                                    <MenuItem value="popularity">Popularity</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            // cuttedPrice={600}
                            rating={2.5}
                        />
                        <ProductCard
                            id={1}
                            layout={"vertical"}
                            image="/assets/img/public/home/restaurant.jpg"
                            title="Party Fast Food"
                            description="with over 6,000 species, ranging across all continents except Antarctica"
                            price={500}
                            cuttedPrice={600}
                            rating={2.5}
                        />

                    </div>
                    <button className="btn self-center mt-6">View all dishes</button>
                </div>
                <div className="my-10">
                    <Typography variant="h4" className="heading">Reviews</Typography>
                    {/* <h3 className="border-b-2 mb-5 text-xl font-semibold">19 Comments</h3> */}
                    <div className="flex items-start gap-5">
                        <Image src="/assets/img/user.png" width={50} height={50} alt="Logo" />
                        <div className="w-full">
                            <Rating name="half-rating" size="large" className="relative top-1.5" onChange={handleRating} defaultValue={0} precision={0.5} />
                            <textarea className="w-full mt-2 h-20 border border-gray-800 px-3 py-2 rounded-md" placeholder="Write a review..."></textarea>
                            <button className="btn">Submit</button>
                        </div>
                    </div>
                    <div className="mt-5">
                        <h3 className="border-b-2 text-xl font-semibold">19 Reviews</h3>
                        <div className="my-4 bg-gray-100 py-3 px-4 rounded-lg">
                            <div className="flex justify-between items-start ">
                                <div className="flex items-center gap-4">
                                    <Image src="/assets/img/user.png" width={45} height={45} alt="Logo" />
                                    <div>
                                        <Typography variant="body1">John Doe</Typography>
                                        <Rating name="half-rating" size="small" defaultValue={2} precision={0.5} readOnly />
                                    </div>
                                </div>
                                <div className="flex gap-2 text-sm italic font-medium text-[#6c757d]"><FaCalendarAlt /> 12 Jan, 2025</div>
                            </div>
                            <Typography variant="body1" className="mt-1">Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</Typography>
                        </div>
                        <div className="my-4 bg-gray-100 py-3 px-4 rounded-lg">
                            <div className="flex justify-between items-start ">
                                <div className="flex items-center gap-4">
                                    <Image src="/assets/img/user.png" width={45} height={45} alt="Logo" />
                                    <div>
                                        <Typography variant="body1">John Doe</Typography>
                                        <Rating name="half-rating" size="small" defaultValue={2} precision={0.5} readOnly />
                                    </div>
                                </div>
                                <div className="flex gap-2 text-sm italic font-medium text-[#6c757d]"><FaCalendarAlt /> 12 Jan, 2025</div>
                            </div>
                            <Typography variant="body1" className="mt-1">Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</Typography>
                        </div>
                        <div className="my-4 bg-gray-100 py-3 px-4 rounded-lg">
                            <div className="flex justify-between items-start ">
                                <div className="flex items-center gap-4">
                                    <Image src="/assets/img/user.png" width={45} height={45} alt="Logo" />
                                    <div>
                                        <Typography variant="body1">John Doe</Typography>
                                        <Rating name="half-rating" size="small" defaultValue={2} precision={0.5} readOnly />
                                    </div>
                                </div>
                                <div className="flex gap-2 text-sm italic font-medium text-[#6c757d]"><FaCalendarAlt /> 12 Jan, 2025</div>
                            </div>
                            <Typography variant="body1" className="mt-1">Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</Typography>
                        </div>
                        <div className="my-4 bg-gray-100 py-3 px-4 rounded-lg">
                            <div className="flex justify-between items-start ">
                                <div className="flex items-center gap-4">
                                    <Image src="/assets/img/user.png" width={45} height={45} alt="Logo" />
                                    <div>
                                        <Typography variant="body1">John Doe</Typography>
                                        <Rating name="half-rating" size="small" defaultValue={2} precision={0.5} readOnly />
                                    </div>
                                </div>
                                <div className="flex gap-2 text-sm italic font-medium text-[#6c757d]"><FaCalendarAlt /> 12 Jan, 2025</div>
                            </div>
                            <Typography variant="body1" className="mt-1">Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica</Typography>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Restaurant