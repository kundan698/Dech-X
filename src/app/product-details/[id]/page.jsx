'use client'

import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { CiHeart } from "react-icons/ci"
import { RiStarFill } from "react-icons/ri"
import { TbTruckDelivery } from "react-icons/tb"
import { FiMinus, FiPlus } from "react-icons/fi"
import { RiArrowDownSLine } from "react-icons/ri"
import toast, { Toaster } from 'react-hot-toast'
import confetti from 'canvas-confetti'
import { SnitchContext } from '@/app/ContextApi/Context'

export default function Page() {

  const { Cart, setCart } = useContext(SnitchContext)

  const params = useParams()

  const [product, setProduct] = useState(null)
  const [path, setPath] = useState('')
  const [mainImage, setMainImage] = useState('')
  const [selectedSize, setSelectedSize] = useState('M')
  const [quantity, setQuantity] = useState(1)
  const [openAccordion, setOpenAccordion] = useState(0)

  /* ================= FETCH PRODUCT ================= */

  useEffect(() => {

    axios
      .get(
        `http://localhost:4444/websites/casual-jeans-product/casual-product-find`
      )
      .then((res) => res.data)
      .then((result) => {

        if (result.status === 1) {

          const singleProduct =
            result.data.find(
              (item) => item._id === params.id
            )

          setProduct(singleProduct)

          setPath(result.path)

          if (singleProduct?.ProductGallery?.length > 0) {

            setMainImage(
              singleProduct.ProductGallery[0]
            )

          }
        }
      })

  }, [params.id])

  /* ================= CONFETTI ================= */

  const fireConfetti = () => {

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    })

  }

  /* ================= ADD CART ================= */

  const addToCart = () => {

    const exists = Cart.find(
      (item) => item.id === product._id
    )

    if (exists) {

      toast.error('Already Added')

      return
    }

    const obj = {

      id: product._id,
      ProductName: product.ProductName,
      Price: product.Price,
      MRP: product.MRP,
      ProductImage:
        path + product.ProductImage,
      QTY: quantity,
      Rating:product.Rating,
      size: selectedSize

    }

    setCart([...Cart, obj])

    fireConfetti()

    toast.success(
      'Added To Cart Successfully'
    )
  }

  /* ================= FAQ ================= */

  const faqs = [

    {
      title: 'Product Details',
      content:
        'Premium quality fabric with modern fitting. Designed for everyday comfort and long-lasting durability.'
    },

    {
      title: 'Delivery Information',
      content:
        'Free delivery available across 5000+ pincodes. Estimated delivery within 2-4 working days.'
    },

    {
      title: 'Return & Exchange',
      content:
        'Easy 7-day return and exchange available. Product should be unused with original tags.'
    }

  ]

  /* ================= LOADER ================= */

  if (!product) {

    return (

      <div className='h-screen flex justify-center items-center bg-white'>

        <div className='relative'>

          <div className='h-[70px] w-[70px] rounded-full border-[4px] border-[#ddd] border-t-black animate-spin'></div>

          <div className='absolute top-[12px] left-[12px] h-[45px] w-[45px] rounded-full border-[4px] border-[#f37a47] border-b-transparent animate-spin'></div>

        </div>

      </div>

    )
  }

  return (

    <>
      <Toaster position='top-center' />

      <div className='bg-[#fafafa] min-h-screen px-6 lg:px-12 py-10'>

        <div className='grid lg:grid-cols-2 gap-10'>

          {/* ================= LEFT SIDE ================= */}

          <div className='flex gap-5'>

            {/* THUMBNAILS */}

            <div className='flex flex-col gap-4'>

              {
                product?.ProductGallery?.map((img, index) => (

                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    key={index}
                    onClick={() => setMainImage(img)}
                    src={`http://localhost:4444/Uploads-Image/ProductJeanssubcate/${img}`}
                    className={`h-[110px] w-[90px] object-cover rounded-2xl cursor-pointer border-2 transition-all duration-300
                      
                    ${mainImage === img
                        ? 'border-black shadow-xl'
                        : 'border-transparent'
                      }
                    
                    `}
                  />

                ))
              }

            </div>

            {/* MAIN IMAGE */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='flex-1 overflow-hidden rounded-3xl bg-white border border-[#eee] shadow-lg'
            >

              <img
                src={`http://localhost:4444/Uploads-Image/ProductJeanssubcate/${mainImage}`}
                className='w-full h-full object-cover hover:scale-105 transition-all duration-700'
              />

            </motion.div>

          </div>

          {/* ================= RIGHT SIDE ================= */}

          <div className='bg-white rounded-3xl p-8 border border-[#eee] shadow-sm'>

            {/* TITLE */}

            <div className='flex justify-between items-start gap-5'>

              <div>

                <h1 className='text-[35px] font-bold leading-tight'>
                  {product.ProductName}
                </h1>

                <div className='flex items-center gap-2 mt-3'>

                  <div className='flex items-center gap-1 bg-[#064312] text-white px-3 py-1 rounded-full text-[13px]'>

                    <RiStarFill />

                    <span>4.8</span>

                  </div>

                  <p className='text-gray-500 text-[14px]'>
                    120 Reviews
                  </p>

                </div>

              </div>

              <button className='h-[50px] w-[50px] rounded-full border flex justify-center items-center hover:bg-black hover:text-white transition-all duration-300'>

                <CiHeart className='text-[24px]' />

              </button>

            </div>

            {/* PRICE */}

            <div className='flex items-center gap-3 mt-6'>

              <h2 className='text-[32px] font-bold'>
                ₹{product.Price}
              </h2>

              <span className='text-[20px] line-through text-gray-400'>
                ₹{product.MRP}
              </span>

              <span className='bg-green-100 text-green-700 text-[13px] px-3 py-1 rounded-full font-semibold'>
                30% OFF
              </span>

            </div>

            {/* DESCRIPTION */}

            <p className='text-gray-600 leading-[28px] mt-6 text-[15px]'>
              {product.Description}
            </p>

            {/* COLORS */}

            <div className='mt-8'>

              <h3 className='font-semibold text-[15px] mb-4 uppercase'>
                Colors
              </h3>

              <div className='flex gap-3'>

                {
                  [
                    '#000',
                    '#1e3a8a',
                    '#991b1b',
                    '#166534'
                  ].map((color, index) => (

                    <div
                      key={index}
                      style={{ background: color }}
                      className='h-[45px] w-[45px] rounded-full border-4 border-white shadow-md cursor-pointer hover:scale-110 transition-all duration-300'
                    ></div>

                  ))
                }

              </div>

            </div>

            {/* SIZE */}

            <div className='mt-8'>

              <div className='flex justify-between items-center mb-4'>

                <h3 className='font-semibold uppercase text-[15px]'>
                  Select Size
                </h3>

                <button className='underline text-[13px]'>
                  Size Chart
                </button>

              </div>

              <div className='flex gap-3 flex-wrap'>

                {
                  ['S', 'M', 'L', 'XL', 'XXL']
                    .map((size, index) => (

                      <button
                        key={index}
                        onClick={() => setSelectedSize(size)}
                        className={`h-[50px] w-[70px] rounded-2xl border transition-all duration-300 text-[14px] font-semibold
                          
                        ${selectedSize === size
                            ? 'bg-black text-white border-black'
                            : 'hover:bg-black hover:text-white'
                          }
                        
                        `}
                      >
                        {size}
                      </button>

                    ))
                }

              </div>

            </div>

            {/* DELIVERY */}

            <div className='mt-8 bg-[#f8f8f8] rounded-2xl p-5 flex items-center gap-4'>

              <TbTruckDelivery className='text-[35px] text-[#f37a47]' />

              <div>

                <h4 className='font-semibold'>
                  Free Delivery
                </h4>

                <p className='text-[13px] text-gray-500 mt-1'>
                  Delivery within 2-4 business days
                </p>

              </div>

            </div>

            {/* QUANTITY */}

            <div className='mt-8 flex items-center gap-5'>

              <div className='flex items-center justify-between w-[160px] h-[55px] rounded-2xl border px-5'>

                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >

                  <FiMinus />

                </button>

                <span className='font-bold text-[18px]'>
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                >

                  <FiPlus />

                </button>

              </div>

              <button
                onClick={addToCart}
                className='flex-1 h-[55px] rounded-2xl bg-black text-white uppercase tracking-[2px] text-[13px] hover:scale-[1.02] transition-all duration-300'
              >
                Add To Cart
              </button>

            </div>

            {/* ACCORDION */}

            <div className='mt-10 border-t pt-6'>

              {
                faqs.map((item, index) => (

                  <div
                    key={index}
                    className='border-b py-4'
                  >

                    <button
                      onClick={() =>
                        setOpenAccordion(
                          openAccordion === index
                            ? null
                            : index
                        )
                      }
                      className='w-full flex justify-between items-center'
                    >

                      <h3 className='font-semibold text-[15px]'>
                        {item.title}
                      </h3>

                      <motion.div
                        animate={{
                          rotate:
                            openAccordion === index
                              ? 180
                              : 0
                        }}
                      >

                        <RiArrowDownSLine className='text-[25px]' />

                      </motion.div>

                    </button>

                    <AnimatePresence>

                      {
                        openAccordion === index && (

                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0
                            }}
                            animate={{
                              height: 'auto',
                              opacity: 1
                            }}
                            exit={{
                              height: 0,
                              opacity: 0
                            }}
                            transition={{
                              duration: 0.35
                            }}
                            className='overflow-hidden'
                          >

                            <p className='pt-4 text-[14px] text-gray-600 leading-[28px]'>
                              {item.content}
                            </p>

                          </motion.div>

                        )
                      }

                    </AnimatePresence>

                  </div>

                ))
              }

            </div>

          </div>

        </div>

      </div>
    </>
  )
}