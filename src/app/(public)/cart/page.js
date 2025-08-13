import { Typography } from '@mui/material'
import React from 'react'
import { FaArrowRight, FaRegTrashCan } from 'react-icons/fa6'

function Cart() {
    return (
        <div className="w-[90%] py-5 mx-auto">
            <Typography variant="h1" className="heading">Cart</Typography>
            <div className="border rounded-lg px-5 py-4">
                <Typography variant="h5" className="font-bold" >Products</Typography>
                <Typography variant="body1" >You have 2 products in your cart</Typography>

                {/* <div className="p-5 border-2  rounded-md">
                    <h3 className="text-2xl font-semibold">Your Orders</h3>
                    <p>You have 2 in your cart.</p>

                </div> */}
                <div className="mt-3  flex flex-col gap-2 overflow-x-auto">
                    <div className="lg:w-full w-[1100px] border border-gray-200 shadow-md flex  *:font-semibold">
                        <p className="basis-[5%]  flex items-center justify-center py-2 border-r-2 border-gray-500">S.No.</p>
                        <p className="basis-[40%] flex items-center justify-center py-2 border-r-2 border-gray-500">Item</p>
                        <p className="basis-[15%] flex items-center justify-center py-2 border-r-2 border-gray-500">Price</p>
                        <p className="basis-[10%] flex items-center justify-center py-2 border-r-2 border-gray-500">Quantity</p>
                        <p className="basis-[20%] flex items-center justify-center py-2 border-r-2 border-gray-500">Total</p>
                        <p className="basis-[10%] flex items-center justify-center py-2">
                            <FaRegTrashCan className="text-lg cursor-pointer" data-cart-id="all" />
                        </p>
                    </div>
                    <div className="lg:w-full w-[1100px] border border-gray-200 shadow-md flex  ">
                        <p className="basis-[5%]  flex items-center justify-center py-2 border-r-2 border-gray-500">1.</p>
                        <div className="basis-[40%] flex items-center gap-3 px-3 py-3 border-r-2 border-gray-500">
                            <img src="/assets/img/public/home/burger_pic.png" className="w-24" alt="Product Thumbnail" />
                                <p>Burger</p>
                        </div>
                        <p className="basis-[15%] flex items-center justify-center py-2 border-r-2 border-gray-500">Rs. 200</p>
                        <p className="basis-[10%] flex items-center justify-center py-2 border-r-2 border-gray-500">2</p>
                        <p className="basis-[20%] flex items-center justify-center py-2 border-r-2 border-gray-500">Rs. 222</p>
                        <p className="basis-[10%] flex items-center justify-center py-2">
                            <FaRegTrashCan className="text-lg cursor-pointer" data-cart-id="2" />
                        </p>
                    </div>
                    <div className="lg:w-full w-[1100px] border border-gray-200 shadow-md flex  *:font-semibold">
                        <p className="basis-[10%]  flex items-center justify-center py-2 ">Total:</p>
                        <p className="basis-[40%] flex items-center justify-center py-2 "></p>
                        <p className="basis-[10%] flex items-center justify-center py-2 "></p>
                        <p className="basis-[10%] flex items-center justify-center py-2 "></p>
                        <p className="basis-[20%] flex items-center justify-center py-2 ">Rs. 200</p>
                        <p className="basis-[10%] flex items-center justify-center py-2 "></p>
                    </div>
                    <div></div>
                </div>
            </div>
            <div className="p-5 border-2  rounded-md mt-5 flex md:flex-row flex-col md:gap-3 gap-10 ">
                <div className="basis-[33%]">
                    <h3 className="text-xl font-semibold mb-3">Payment methods</h3>
                    <div>
                        <div className="flex items-center mb-2">
                            <input id="cod" defaultChecked type="radio" value="cod" name="payment_type" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 " />
                            <label htmlFor="cod" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Cash on Delivery</label>
                        </div>
                        <div className="flex items-center">
                            <input id="card" type="radio" value="card" name="payment_type" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 " />
                            <label htmlFor="card" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Card Payment</label>
                        </div>
                    </div>
                </div>
                <div className="basis-[33%]">
                    <h3 className="text-xl font-semibold mb-3">Select Address</h3>
                    <button type="button" data-modal-target="select-address-modal" data-modal-toggle="select-address-modal" className="btn">Select Address</button>
                    <p className="selected-address hidden p-3 bg-gray-200 mt-3 rounded-md text-sm"></p>
                </div>
                <div className="basis-[33%]">
                    <h3 className="text-xl font-semibold mb-3">Total Amount</h3>
                    <div className="flex justify-between py-2 border-b">
                        <p>Subtotal</p>
                        <p>Rs. 200</p>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                        <p>Delivery Charges</p>
                        <p>Rs. 22</p>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                        <p>Total</p>
                        <p>Rs. 200</p>
                    </div>
                    <div className="checkout-btn flex justify-between bg-black text-white py-3 px-5 rounded-md mt-5 cursor-pointer">
                        <p>Rs. 200</p>
                        <p className="flex items-center gap-2">Checkout<FaArrowRight /></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart