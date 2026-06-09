'use client'
import { SnitchContext } from '@/app/ContextApi/Context'
import { useRouter } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { RxCross2 } from "react-icons/rx"

export default function CartModals({ getCart, setCartModal }) {
  const { Cart, setCart } = useContext(SnitchContext)

  // Remove Item
  const removeItem = (id) => {
    const updatedCart = Cart.filter(item => item._id !== id)
    setCart(updatedCart)
  }

  // Update Quantity
  const updateQty = (id, type) => {
    const updatedCart = Cart.map(item => {
      if (item._id === id) {
        if (type === "inc") item.quantity += 1
        if (type === "dec" && item.quantity > 1) item.quantity -= 1
      }
      return item
    })
    setCart([...updatedCart])
  }

  // Total Price
  let [getAmount,setAmount] = useState(0)
    let platformCharge = 3
    let [getPrice,setPrice] = useState(0)
     let shippingCharcge = 10
      useEffect(()=>{
          let Total=0
          Cart.filter((qty)=>{
             Total+=((qty.Price)*(qty.QTY))
            /*  setPrice(qty.Price) */
          })
          
          setAmount(Total)
      },[Cart])

      let Router = useRouter()


  return (
    <div className="fixed top-0 right-0 h-full w-full bg-black/40 z-[9999] flex justify-end">

      {/* Modal */}
      <div className="bg-white h-full w-[400px] shadow-xl flex flex-col">

        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <RxCross2 
            className="cursor-pointer text-xl"
            onClick={() => setCartModal(!getCart)}
          />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          {Cart.length === 0 ? (
            <p className="text-center text-gray-500">Cart is empty</p>
          ) : (
            Cart.map((item) => (
              <div key={item._id} className="flex gap-3 border p-3 rounded-lg shadow-sm">

                {/* Image */}
                <img 
                  src={item.ProductImage} 
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  
                  <div>
                    <h3 className="font-medium">{item.ProductName}</h3>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                    <p className="text-sm font-semibold">₹{item.Price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button 
                      onClick={() => updateQty(item._id, "dec")}
                      className="px-2 border rounded"
                    >-</button>

                    <span>{item.QTY}</span>

                    <button 
                      onClick={() => updateQty(item._id, "inc")}
                      className="px-2 border rounded"
                    >+</button>
                  </div>
                </div>

                {/* Remove */}
                <button 
                  onClick={() => removeItem(item._id)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>

              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t">
          <div className="flex  justify-between mb-3 font-semibold">
            <span>Total:</span>
            <span>₹{getAmount+shippingCharcge+platformCharge}</span>
          </div>

          <button type='button' onClick={()=>Router.push('/Check-Out/checkout')} className="checks">
            Checkout
          </button>
        </div>

      </div>
    </div>
  )
}