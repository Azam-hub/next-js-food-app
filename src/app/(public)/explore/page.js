"use client"

import React, { useState } from 'react'
import RestaurantCard from '../_components/RestaurantCard'
import { Box, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material'
import ProductCard from '../_components/ProductCard'
import { IoFilter } from "react-icons/io5";
import Link from 'next/link'
import { FaFilter } from 'react-icons/fa6'

function Explore() {
    const [restaurantsFilter, setRestaurantsFilter] = useState(""); // State to store the selected filter
    const [dishesFilter, setDishesFilter] = useState(""); // State to store the selected filter

    // const handleFilterChange = (event) => {
    //     setFilter(event.target.value); // Update the filter state
    // };
    return (
        <div className="w-[90%] mx-auto">
            <div className="my-10 flex flex-col ">
                <div className="flex justify-between items-center mb-3">
                    <Typography variant="h4" className="heading">Explore Restaurant</Typography>
                    <Box sx={{ minWidth: 150 }}>
                        <FormControl fullWidth>
                            <InputLabel id="filter-label" className="flex items-center gap-2 p-0"><IoFilter /> Filter By</InputLabel>
                            <Select
                                labelId="filter-label"
                                id="filter-select"
                                value={restaurantsFilter}
                                onChange={(e)=>setRestaurantsFilter(e.target.value)}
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
                {/* <Link href="#" className="text-blue-600 underline text-center self-center mt-5">View all restaurants</Link> */}
                <button className="btn self-center mt-6">View all restaurants</button>
            </div>
            <div className="my-10 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                    <Typography variant="h4" className="heading">Explore Dishes</Typography>
                    <Box sx={{ minWidth: 150 }}>
                        <FormControl fullWidth>
                            <InputLabel id="filter-label" className="flex items-center gap-2 p-0"><IoFilter /> Filter By</InputLabel>
                            <Select
                                labelId="filter-label"
                                id="filter-select"
                                value={dishesFilter}
                                onChange={(e)=>setDishesFilter(e.target.value)}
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
        </div>
    )
}

export default Explore