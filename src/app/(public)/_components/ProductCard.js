import { Rating, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import QuantityCounter from './QuantityCounter'
import { useState } from 'react'

function ProductCard({ id, layout, image, title, description, price, cuttedPrice, rating }) {
    const [quantity, setQuantity] = useState(1)
    // console.log(quantity);

    const addToCart = () => {
        // console.log("Product added to quantity id", id, quantity);
    }
    
    return (
        <div className={`card ${layout == "horizontal" ? "flex items-center gap-4" : ""}`}>  {/* flex items-center */}
            <div className="basis-[40%]">
                <Image src={image} width={600} height={600} className="card-image !mb-0" alt="Product Pic" />
            </div>
            <div className={`basis-[60%] ${layout == "vertical" ? "flex flex-col items-center gap-1 mt-3" : ""}`}>  {/* flex flex-col items-center */}
                {/* <h3>Zinger Burger</h3> */}
                <Typography gutterBottom variant="h5" component="div">
                    {title}
                </Typography>

                <Typography 
                variant="body2" 
                sx={{ color: 'text.secondary', textAlign: `${layout == "vertical" ? "center" : "left"}` }} 
                component="div">
                    {description}
                </Typography>

                <div className="mt-2" >
                    <Rating name="half-rating" defaultValue={rating} precision={0.5} readOnly />
                </div>

                <div className={`flex ${layout == "vertical" ? "justify-around" : "justify-between"} items-center w-full`}>
                    <div>
                        {/* <Typography variant="h6" sx={{fontWeight: "800"}} component="div">
                            Rs. 300
                        </Typography> */}
                        {/* <div className="flex items-center gap-2">
                            <Typography variant="h6" sx={{fontSize: "21px", fontWeight: "800", textDecoration: "underline"}} component="div">
                                Rs. 500
                            </Typography>
                            <Typography variant="body2" sx={{fontSize: "13px", textDecoration: "line-through"}} component="div">
                                Rs. 500
                            </Typography>
                        </div> */}

                        {cuttedPrice ?
                        <div className="flex items-center gap-2">
                            <Typography variant="h6" sx={{fontSize: "21px", fontWeight: "800", textDecoration: "underline"}} component="div">
                                Rs. {price}
                            </Typography>
                            <Typography variant="body2" sx={{fontSize: "13px", textDecoration: "line-through"}} component="div">
                                Rs. {cuttedPrice}
                            </Typography>
                        </div>
                        :
                        <Typography variant="h6" sx={{fontWeight: "800"}} component="div">
                            Rs. {price}
                        </Typography>
                        }
                    </div>
                    <div className="mt-2">
                        <QuantityCounter quantity={quantity} setQuantity={setQuantity} />
                    </div>
                </div>
                <button className="btn mt-3 w-full text-sm" onClick={addToCart}>Add to Cart</button>
            </div>
        </div>
    )
}

export default ProductCard