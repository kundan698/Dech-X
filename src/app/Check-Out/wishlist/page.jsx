'use client'
import React, { useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, Star } from 'lucide-react'
import { SnitchContext } from '@/app/ContextApi/Context'
import Swal from 'sweetalert2'

export default function WishlistPage() {
  let {Wishlist,setWishlist} = useContext(SnitchContext)
  

  const removeItem = (id) => {

    Swal.fire({
      title: 'Are you sure?',
      text: "Item will be removed!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then((result)=>{
        if(result.isConfirmed){

          setWishlist(Wishlist.filter((item) => item.id !== id))
          Swal.fire({
            icon: 'success',
            title: 'Product removed Successfull',
            timer: 1800,
            showConfirmButton: false
          })

        }
    })
    
      
   
  }

   let [Load,setLoad] = useState(true)

   useEffect(()=>{
      if(Load==true){
          setTimeout(()=>{
             setLoad(false)
          },3000)
      }
     
   },[Load])

    if(Load){
       return(
        <>
         <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#ffffff] backdrop-blur-sm">

<div className="relative h-[80px] w-[80px]">
  
  

<div className="
h-[70px]
w-[70px]
rounded-full
border-[5px]
border-t-transparent
animate-spin
loader
">
</div>
 
 

</div>

           </div>
        </>
       )
    }

  return (
    <div className="min-h-screen bg-gray-100 p-6 mt-[5%]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500 fill-red-500 animate-pulse" />
            Wishlist ({Wishlist.length})
          </h1>
        </motion.div>

        {/* Empty State */}
        {Wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Heart className="mx-auto w-16 h-16 text-red-500 mb-4" />
            <h2 className="text-2xl font-semibold">Your Wishlist is Empty</h2>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5 gap-8">
            <AnimatePresence>
              {Wishlist.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative">
                    <img
                      src={item.ProductImage}
                      alt={item.name}
                      className="w-full  h-[250px] object-cover"
                    />

                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h2 className="text-xl font-semibold mb-2">
                      {item.ProductName}
                    </h2>

                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{item.Rating}</span>
                    </div>

                    <p className="text-2xl font-bold text-green-600 mb-5">
                      ₹{item.Price}
                    </p>

                    <div className="flex gap-3">
                      <button className="flex-1 w-[20px] bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition">
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </button>

                      <button className="border border-black px-5 rounded-xl hover:bg-black hover:text-white transition">
                        Buy
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}