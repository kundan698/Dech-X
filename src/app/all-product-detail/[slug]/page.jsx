'use client'

import React, { useContext, useEffect, useState } from 'react'
import { RiArrowDownSLine } from "react-icons/ri"
import { CiHeart } from "react-icons/ci"
import { IoGridOutline } from "react-icons/io5"
import { FiFilter } from "react-icons/fi"
import { motion, AnimatePresence } from "framer-motion"
import Link from 'next/link'
import { SnitchContext } from '@/app/ContextApi/Context'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import confetti from 'canvas-confetti'
import Swal from 'sweetalert2'

export default function Page() {

  /* ================= CONTEXT ================= */

  const { Wishlist, setWishlist } = useContext(SnitchContext)

  /* ================= STATES ================= */

  const [getSort, setSort] = useState(false)
  const [getProduct, setProduct] = useState([])
  const [getPath, setPath] = useState('')
  const [openFilter, setOpenFilter] = useState('category')
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')
  const params = useParams()
  let [loading,setLoading] = useState(false)
  let Router = useRouter()

  /* ================= FETCH ================= */

  useEffect(() => {
    axios
      .get(`http://localhost:4444/websites/casual-jeans-product/find-casual-product/${params.slug}`)
      .then(res => res.data)
      .then(result => {
        if (result.status === 1) {
          setProduct(result.data)
          setPath(result.path1)
          setInterval(()=>{
             setLoading(true)
          },5000)
        }
      })
  }, [params.slug])

  /* ================= WISHLIST ================= */

  const isInWishlist = (id) => {
    return Wishlist.some(item => item.id === id)
  }

  const playSound = () => {
    let sound = new Audio('/Sounds/success-340660.mp3')
    sound.volume = 0.5
    sound.play().catch((err) => console.log(err))
  }

  const Confettin = () => {
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff4d6d", "#ffb703", "#06d6a0"]
    })
  }

  const toggleWishlist = (item) => {

    if (isInWishlist(item._id)) {

      setWishlist(prev =>
        prev.filter(w => w.id !== item._id)
      )

    } else {

      setWishlist(prev => [
        ...prev,
        {
          id: item._id,
          ProductName: item.ProductName,
          
          Price: item.Price,
          MRP: item.MRP,
          ProductImage: getPath + item.ProductImage
        }
      ])

      playSound()
      Confettin()
      Swal.fire({
        icon: 'success',
        title: 'Wishlist added Successfull',
        timer: 1800,
        showConfirmButton: false
      })
    }
  }

  /* ================= FILTER DATA ================= */

  const sizes = ['S', 'M', 'L', 'XL', 'XXL']

  const colors = [
    '#000000',
    '#ffffff',
    '#1e40af',
    '#dc2626',
    '#16a34a'
  ]


  


  /* ================= UI ================= */

  return (
    <div className='bg-[#fafafa] min-h-screen'>

      {/* ================= HEADER ================= */}

      <div className='fixed top-0 left-0 w-full z-[999] bg-white/90 backdrop-blur-md border-b border-[#eee] h-[80px] flex justify-between items-center px-6'>

        <Link href={'/'}>
          <img
            src='https://www.dechx.in/cdn/shop/files/5.png?v=1740138541&width=270'
            alt=''
            className='h-[45px] object-contain'
          />
        </Link>

        <div className='flex items-center gap-5'>

          <div className='flex items-center gap-2 border px-4 py-2 rounded-full bg-[#f7f7f7]'>
            <IoGridOutline className='text-[20px]' />
            <p className='text-[14px] font-medium'>Products</p>
          </div>

          <Link href={'/wishlist'}>
            <div className='relative cursor-pointer'>

              <CiHeart className='text-[33px]' />

              {Wishlist.length > 0 && (
                <span className='absolute -top-1 -right-2 bg-red-500 text-white text-[11px] font-semibold h-[20px] w-[20px] rounded-full flex justify-center items-center'>
                  {Wishlist.length}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>

      {/* ================= MAIN ================= */}

      <div className='grid grid-cols-[280px_auto] gap-6 pt-[110px] px-5'>

        {/* ================= FILTER SIDEBAR ================= */}

        <div className='sticky top-[95px] h-[85vh] overflow-y-auto rounded-3xl bg-white border border-[#eee] shadow-sm p-5'>

          <div className='flex items-center gap-2 mb-6'>
            <FiFilter className='text-[20px]' />
            <h2 className='font-bold text-[20px]'>
              Filters
            </h2>
          </div>

          {/* ================= ACCORDION ================= */}

          {
            [
              {
                key: 'category',
                title: 'Categories',
                content: (
                  <div className='flex flex-col gap-3'>
                    <label className='flex gap-2 items-center cursor-pointer'>
                      <input type='checkbox' />
                      <span className='text-[14px]'>T-Shirts</span>
                    </label>

                    <label className='flex gap-2 items-center cursor-pointer'>
                      <input type='checkbox' />
                      <span className='text-[14px]'>Jeans</span>
                    </label>

                    <label className='flex gap-2 items-center cursor-pointer'>
                      <input type='checkbox' />
                      <span className='text-[14px]'>Shirts</span>
                    </label>
                  </div>
                )
              },

              {
                key: 'size',
                title: 'Sizes',
                content: (
                  <div className='flex flex-wrap gap-2'>

                    {
                      sizes.map((item, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedSize(item)}
                          className={`h-[42px] w-[42px] rounded-xl border text-[13px] font-medium transition-all duration-300
                            
                          ${selectedSize === item
                              ? 'bg-black text-white border-black'
                              : 'bg-white hover:bg-black hover:text-white'
                            }
                            
                          `}
                        >
                          {item}
                        </button>
                      ))
                    }

                  </div>
                )
              },

              {
                key: 'color',
                title: 'Colors',
                content: (
                  <div className='flex gap-3 flex-wrap'>

                    {
                      colors.map((item, index) => (
                        <div
                          key={index}
                          onClick={() => setSelectedColor(item)}
                          style={{ background: item }}
                          className={`h-[35px] w-[35px] rounded-full cursor-pointer border-2 transition-all duration-300
                            
                          ${selectedColor === item
                              ? 'scale-110 border-black'
                              : 'border-[#ddd]'
                            }
                          
                          `}
                        ></div>
                      ))
                    }

                  </div>
                )
              },

              {
                key: 'price',
                title: 'Price',
                content: (
                  <div className='flex flex-col gap-3'>

                    {
                      ['Under ₹999', '₹1000 - ₹1999', 'Above ₹2000'].map((item, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedPrice(item)}
                          className={`border rounded-xl h-[42px] text-[14px] transition-all duration-300
                            
                          ${selectedPrice === item
                              ? 'bg-black text-white'
                              : 'hover:bg-black hover:text-white'
                            }
                          
                          `}
                        >
                          {item}
                        </button>
                      ))
                    }

                  </div>
                )
              }

            ].map((section, index) => (

              <div
                key={index}
                className='border-b border-[#eee] py-4'
              >

                <div
                  onClick={() => setOpenFilter(openFilter === section.key ? '' : section.key)}
                  className='flex justify-between items-center cursor-pointer'
                >
                  <h3 className='font-semibold text-[15px]'>
                    {section.title}
                  </h3>

                  <motion.div
                    animate={{
                      rotate: openFilter === section.key ? 180 : 0
                    }}
                  >
                    <RiArrowDownSLine className='text-[24px]' />
                  </motion.div>
                </div>

                <AnimatePresence>

                  {
                    openFilter === section.key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className='overflow-hidden'
                      >

                        <div className='pt-4'>
                          {section.content}
                        </div>

                      </motion.div>
                    )
                  }

                </AnimatePresence>

              </div>

            ))
          }

        </div>

        {/* ================= PRODUCTS ================= */}

        <div>

          {/* TOPBAR */}

          <div className='flex justify-between items-center mb-6'>

            <div>
              <h1 className='text-[30px] font-bold uppercase tracking-[2px]'>
                Trousers Collection
              </h1>

              <p className='text-gray-500 text-[14px] mt-1'>
                Showing {getProduct.length} products
              </p>
            </div>

            <div className='relative'>

              <button
                onClick={() => setSort(!getSort)}
                className='h-[45px] px-5 rounded-2xl border bg-white flex items-center gap-2 hover:shadow-md transition-all duration-300'
              >
                <span className='text-[14px] font-medium'>
                  Sort By
                </span>

                <RiArrowDownSLine className='text-[22px]' />
              </button>

              <AnimatePresence>

                {
                  getSort && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className='absolute right-0 top-[60px] w-[230px] bg-white border border-[#eee] rounded-2xl shadow-2xl overflow-hidden z-50'
                    >

                      {
                        [
                          'Newest',
                          'Price Low To High',
                          'Price High To Low',
                          'Best Selling'
                        ].map((item, index) => (
                          <button
                            key={index}
                            className='w-full cursor-pointer text-left px-5 h-[50px] hover:bg-[#116304] hover:text-white transition-all duration-300 text-[14px]'
                          >
                            {item}
                          </button>
                        ))
                      }

                    </motion.div>
                  )
                }

              </AnimatePresence>

            </div>

          </div>

          {/* PRODUCT GRID */}

          <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>

            {
              getProduct.length > 0 ? (

                getProduct.map((item, index) => (

                  <div
                    key={index}
                    className='group bg-white rounded-3xl overflow-hidden border border-[#eee] shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1'
                  >

                    {/* IMAGE */}

                    <div className='relative overflow-hidden bg-[#f5f5f5]'>

                      <Link href={`/product-details/${item._id}`}>

                        <img
                          src={getPath + item.ProductImage}
                          alt=''
                          className='w-full h-[340px] object-cover transition-all duration-700 group-hover:scale-110'
                        />

                      </Link>

                      {/* OVERLAY */}

                      <div className='absolute inset-0 bg-[rgba(0,0,0,0.05)] opacity-0 group-hover:opacity-100 transition-all duration-500'></div>

                      {/* WISHLIST */}

                      <button
                        onClick={() => toggleWishlist(item)}
                        className={`absolute top-3 right-3 h-[45px] w-[45px] rounded-full backdrop-blur-md flex justify-center items-center shadow-lg transition-all duration-300
                          
                        ${isInWishlist(item._id)
                            ? 'bg-red-500 text-white'
                            : 'bg-white/90 hover:bg-black hover:text-white'
                          }
                        
                        `}
                      >
                        <CiHeart className='text-[24px]' />
                      </button>

                      {/* BADGE */}

                      <div className='absolute top-3 left-3 bg-black text-white text-[10px] tracking-[2px] uppercase px-3 py-1 rounded-full'>
                        New Arrival
                      </div>

                    </div>

                    {/* CONTENT */}

                    <div className='p-4'>

                      <h3 className='text-[15px] font-semibold line-clamp-1'>
                        {item.ProductName}
                      </h3>

                      <p className='text-gray-500 text-[13px] mt-1'>
                        Premium Fashion Collection
                      </p>

                      {/* PRICE */}

                      <div className='flex items-center gap-2 mt-3'>

                        <span className='text-[18px] font-bold'>
                          ₹{item.Price}
                        </span>

                        <span className='text-gray-400 line-through text-[14px]'>
                          ₹{item.MRP}
                        </span>

                      </div>

                      {/* BUTTON */}

                     

                        <button type='button' onClick={()=>Router.push(`/product-details/${item._id}`)} className='mt-4 w-full cursor-pointer h-[48px] rounded-2xl bg-[#058636] text-white text-[13px] uppercase tracking-[1px] hover:bg-black transition-all duration-300'>
                          View Details
                        </button>

                     

                    </div>

                  </div>

                ))

              ) : (

                <>
                  {loading==false ? 

                  <>


  
  <div className='h-[70px] w-[70px] fixed rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin left-[50%] top-[60%]'></div>


                  
                  
                  </>
                  
                  :

                  <>

                   <div className='relative'>
                   <p className='text-[#908f8f]'><span className='text-[#ee1515]'>O'ops ? ...</span> Data not Founds.</p>
                   <img src="https://cdni.iconscout.com/illustration/premium/thumb/data-not-found-illustration-svg-download-png-9404367.png" alt="" />
                   </div>
                  
                  </>
                 }
                
                </>

              )
            }

          </div>

        </div>

      </div>

    </div>
  )
}

