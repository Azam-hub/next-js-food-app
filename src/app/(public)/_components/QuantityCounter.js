// This component is used to increase or decrease the quantity of the product in the cart
import React from 'react'
import { useState } from 'react'

function QuantityCounter({quantity, setQuantity}) {
  // const [quantity, setQuantity] = useState(1)

  const increase = () => {
    setQuantity(quantity + 1);
  }
  
  const decrease = () => {
    setQuantity(quantity <= 1 ? 1 : quantity - 1);
  }

  return (
    <div className="flex items-center gap-2 ">

      <button className={`${quantity == 1 ? "cursor-default bg-[#fb5959]" : "cursor-pointer bg-[#f12828]"} flex justify-center items-center w-8 h-8 rounded-md text-white text-lg`}
      onClick={decrease}
      >-</button>
      <div className="w-5 flex justify-center">{quantity}</div>
      <button className="flex justify-center items-center w-8 h-8 cursor-pointer rounded-md bg-[#2b74d3] text-white text-lg" onClick={increase}>+</button>

    </div>
  )
}

export default QuantityCounter