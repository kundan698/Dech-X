'use client'
import React, { useContext } from 'react'
import { AiOutlineDelete } from "react-icons/ai";
import { SnitchContext } from '../ContextApi/Context';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CartData() {

  const { Cart } = useContext(SnitchContext)

  return (
    <div className='p-5'>

      {Cart.length > 0 ? (

        Cart.map((items, index) => (
          <CartProduct key={index} items={items} />
        ))

      ) : (

        <EmptyCart />

      )}

    </div>
  )
}

//////////////////////////////////////////////////////////
// ✅ EMPTY CART DESIGN (Next Level UI)
//////////////////////////////////////////////////////////

const EmptyCart = () => {

  const router = useRouter()

  return (
    <div className="flex flex-col justify-center items-center h-[70vh] text-center">

      {/* Image */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
        className="w-[150px] mb-5 opacity-80 animate-bounce"
        alt="empty cart"
      />

      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">
        Your Cart is Empty 🛒
      </h2>

      {/* Subtitle */}
      <p className="text-gray-500 mb-6">
        Looks like you haven't added anything yet
      </p>

      {/* Button */}
       

        <button
        onClick={() => router.push('/')}
        className="bg-gradient-to-r from-green-500 cursor-pointer to-green-700 text-white px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
      >
        Continue Shopping →
      </button>
       
       

    </div>
  )
}

//////////////////////////////////////////////////////////
// ✅ CART PRODUCT
//////////////////////////////////////////////////////////

const CartProduct = ({ items }) => {

  const { Cart, setCart } = useContext(SnitchContext)
   let delId = items.id

  const deleteData = () => {

    Swal.fire({
      title: 'Are you sure?',
      text: "Item will be removed!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {

      if (result.isConfirmed) {

        let filterData = Cart.filter((ids)=>ids.id!==delId)
            setCart(filterData)

        Swal.fire("Deleted!", "Item removed successfully.", "success");
      }

    })
  }

  return (

    <div className='border-1 border-solid border-[#0b4702] p-3 mb-4 rounded shadow-lg hover:shadow-2xl transition-all duration-300'>

      <div className='flex justify-between items-center'>

        {/* LEFT */}
        <div className='flex gap-4'>

          <img
            src={items.ProductImage}
            className='h-[120px] w-[100px] object-cover rounded-md'
            alt=""
          />

          <div>

            <h3 className='font-semibold text-lg'>
              {items.ProductName}
            </h3>

            <p className='text-sm text-gray-500'>
              {items.Ratting} ⭐ | {items.color}
            </p>

            <p className='text-sm'>
              Quantity: {items.QTY}
            </p>

            <p className='font-bold text-green-700 mt-1'>
              ₹{items.Price}
            </p>

          </div>

        </div>

        {/* RIGHT */}
        <button
          onClick={deleteData}
          className='text-red-500 text-[14px] underline cursor-pointer hover:scale-110 transition'
        >
          {/* <AiOutlineDelete /> */}
          Remove
        </button>

      </div>

    </div>
  )
}

