import { Rating, Typography } from '@mui/material'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function RestaurantCard({ link, image, title, description, rating }) {
    return (
        <Link href={link} className="card hover:scale-[1.05] hover:rotate-[1deg]">
            <Image src={image} width={900} height={400} className='card-image' alt="Restaurant Pic" />
            {/* <img src="/assets/img/restaurant.jpg" className="w-full h-[200px] object-cover hover:object-contain" alt="Restaurant Pic" /> */}

            <Typography gutterBottom variant="h5" component="div">
                {title}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {description}
            </Typography>
            <div className=" my-2" >
                <Rating name="half-rating" defaultValue={rating} precision={0.5} readOnly />
            </div>
        </Link>
    )
}

export default RestaurantCard