'use client'

import React, { useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { useParams } from 'next/navigation'
import toast, { Toaster } from 'react-hot-toast'
import confetti from 'canvas-confetti'
import Swal from 'sweetalert2'

import {
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiChevronDown,
} from 'react-icons/fi'

import {
  MdOutlineLocalShipping,
  MdOutlineSecurity,
  MdOutlineReplay,
} from 'react-icons/md'

import { FaStar } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'

import { SnitchContext } from '@/app/ContextApi/Context'
import User from '@/app/Modal/UserModal/User'

export default function Page() {

  const { getLoginToken } = useContext(SnitchContext)

  const [openLogin, setOpenLogin] = useState(false)

  useEffect(() => {
    if (getLoginToken) {
      setOpenLogin(true)
    }
  }, [getLoginToken])

  const params = useParams()
  const id = params?.id

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {

      const res = await axios.get(
        'http://localhost:4444/websites/top-products/find-top-web-product'
      )

      if (res?.data?.status === 1) {
        setProducts(res.data.data)
      }

    } catch (error) {
      console.log(error)
    } finally {
       setInterval(()=>{
        setLoading(false)
       },5000)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const product = useMemo(() => {
    return products.find((item) => item._id === id)
  }, [products, id])

  if (loading) {
    return (
      

     <>
      <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-[#fff]'>
  
  <div className='h-[70px] w-[70px] rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin'></div>

</div>
     </>
    )
  }

  return (
    <>
      {openLogin && <User />}

      {product && (
        <ProductDetails product={product} />
      )}

      <Toaster position='bottom-center' />
    </>
  )
}

const ProductDetails = ({ product }) => {

  const { Cart, setCart } = useContext(SnitchContext)

  const gallery = product?.ProductGallery || []

  const [mainImage, setMainImage] = useState(
    gallery?.[0] || ''
  )

  /* DEFAULT UNSELECTED */

  const [selectedColor, setSelectedColor] = useState(null)

  const [selectedSize, setSelectedSize] = useState(null)

  const [qty, setQty] = useState(0)

  const [openSizeModal, setOpenSizeModal] = useState(false)

  const [accordion, setAccordion] = useState(0)

  const sizes = ['S', 'M', 'L', 'XL', 'XXL']

  const colors = [
    {
      name: 'Black',
      value: '#000000',
    },
    {
      name: 'Blue',
      value: '#2563eb',
    },
    {
      name: 'Green',
      value: '#065f46',
    },
    {
      name: 'Red',
      value: '#dc2626',
    },
  ]

  const existingItem = Cart.find(
    (item) =>
      item.id === product._id &&
      item.size === selectedSize &&
      item.color === selectedColor
  )

  const playEffect = () => {

    confetti({
      particleCount: 120,
      spread: 80,
      origin: {
        y: 0.6,
      },
    })

    const sound = new Audio(
      '/Sounds/success-340660.mp3'
    )

    sound.volume = 0.5

    sound.play().catch(() => {})
  }

  const addToCart = () => {

    if (!selectedColor) {
      toast.error('Please Select Color')
      return
    }

    if (!selectedSize) {
      toast.error('Please Select Size')
      return
    }

    const cartObj = {
      id: product._id,
      ProductName: product.ProductName,
      ProductImage:  `http://localhost:4444/Uploads-Image/Top-Product/${mainImage}`,
      Price: product.price,
      QTY: qty || 1,
      size: selectedSize,
      color: selectedColor,
    }

    setCart([...Cart, cartObj])

    setQty(1)

    playEffect()

    /* toast.success('Added To Cart successful') */
    Swal.fire({
      icon: 'success',
      title: 'Product added Successfull',
      timer: 1800,
      showConfirmButton: false
    })
  }

  useEffect(() => {

    if (existingItem && qty >= 1) {

      const updated = Cart.map((item) => {

        if (
          item.id === product._id &&
          item.size === selectedSize &&
          item.color === selectedColor
        ) {
          return {
            ...item,
            QTY: qty,
          }
        }

        return item
      })

      setCart(updated)
      
    }

  }, [qty])

  useEffect(() => {

    if (qty === 0 && existingItem) {

      const filtered = Cart.filter(
        (item) =>
          !(
            item.id === product._id &&
            item.size === selectedSize &&
            item.color === selectedColor
          )
      )

      setCart(filtered)
      
    }

  }, [qty])

  const accordionData = [
    {
      title: 'Product Details',
      content:
        'Premium quality oversized jeans with relaxed fitting, stretchable denim fabric, breathable texture and long lasting stitching quality.',
    },
    {
      title: 'Delivery Information',
      content:
        'Free delivery available across India. Estimated delivery within 2-4 business days depending on your pincode.',
    },
    {
      title: 'Return & Exchange',
      content:
        '7 days easy return and exchange policy available for unused products with original tags.',
    },
    {
      title: 'Wash Care',
      content:
        'Machine wash cold. Do not bleach. Dry in shade. Iron at low temperature.',
    },
  ]

  return (
    <>
      <div className='bg-[#f5f5f5] min-h-screen py-8 px-4 lg:px-10'>

        <div className='max-w-[1500px] mx-auto bg-white mt-[5%] overflow-hidden shadow-[0px_0px_40px_rgba(0,0,0,0.08)]'>

          <div className='grid lg:grid-cols-2'>

            {/* LEFT */}

            <div className='p-5 lg:p-8'>

              <div className='flex gap-4'>

                {/* THUMBNAILS */}

                <div className='flex flex-col gap-4 overflow-auto h-[650px]'>

                  {gallery.map((img, index) => (
                    <div
                      key={index}
                      onClick={() => setMainImage(img)}
                      className={`
                        h-[100px]
                        w-[100px]
                        rounded
                        overflow-hidden
                        border-1
                        cursor-pointer
                        transition-all
                        duration-300
                        ${
                          mainImage === img
                            ? 'border-[#27923d] rounded'
                            : 'border-[#e5e5e5]'
                        }
                      `}
                    >

                      <img
                        src={`http://localhost:4444/Uploads-Image/Top-Product/${img}`}
                        alt=''
                        className='h-full w-full object-cover'
                      />

                    </div>
                  ))}

                </div>

                {/* MAIN IMAGE */}

                <div className='flex-1 bg-[#f7f7f7] rounded-[25px] overflow-hidden relative group'>

                  <img
                    src={`http://localhost:4444/Uploads-Image/Top-Product/${mainImage}`}
                    alt=''
                    className='w-full h-[650px] object-cover transition duration-500 group-hover:scale-105'
                  />

                  <div className='absolute top-5 left-5 bg-[#064312] text-white px-4 py-2 rounded-full text-[13px] font-semibold'>
                    New Arrival
                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className='p-5 lg:p-10 border-l border-[#ececec]'>

              <div className='flex justify-between items-start gap-5'>

                <div>

                  <h1 className='text-[32px] font-bold text-[#111] leading-[42px]'>
                    {product?.ProductName}
                  </h1>

                  <div className='flex items-center gap-3 mt-4'>

                    <div className='bg-[#064312] text-white px-3 py-1 rounded-full flex items-center gap-2'>
                      <FaStar />
                      <span>4.9</span>
                    </div>

                    <p className='text-[#666] text-[15px]'>
                      1.2k Reviews
                    </p>

                  </div>

                </div>

                <div className='text-right'>

                  <h2 className='text-[35px] font-bold text-[#064312]'>
                    ₹{product?.price}
                  </h2>

                  <p className='line-through text-[#777]'>
                    ₹{product?.MRP}
                  </p>

                </div>

              </div>

              {/* DESCRIPTION */}

              <p className='mt-7 text-[15px] text-[#555] leading-[28px]'>
                Premium oversized streetwear fashion with luxury fabric,
                relaxed fitting and modern trendy styling.
              </p>

              {/* COLOR */}

              <div className='mt-10'>

                <div className='flex justify-between items-center mb-5'>

                  <h3 className='text-[18px] font-semibold'>
                    Select Color
                  </h3>

                  <span className='text-[#666] text-[14px]'>
                    {selectedColor || 'Not Selected'}
                  </span>

                </div>

                <div className='flex gap-4 flex-wrap'>

                  {colors.map((item, index) => (
                    <div
                      key={index}
                      onClick={() =>
                        setSelectedColor(item.name)
                      }
                      className={`
                        h-[58px]
                        w-[58px]
                        rounded-full
                        cursor-pointer
                        border-[3px]
                        flex
                        justify-center
                        items-center
                        transition-all
                        duration-300
                        ${
                          selectedColor === item.name
                            ? 'border-black scale-110'
                            : 'border-[#ddd]'
                        }
                      `}
                    >

                      <div
                        className='h-[40px] w-[40px] rounded-full'
                        style={{
                          background: item.value,
                        }}
                      />

                    </div>
                  ))}

                </div>

              </div>

              {/* SIZE */}

              <div className='mt-10'>

                <div className='flex justify-between items-center mb-5'>

                  <h3 className='text-[18px] font-semibold'>
                    Select Size
                  </h3>

                  <button
                    onClick={() =>
                      setOpenSizeModal(true)
                    }
                    className='text-[#064312] underline text-[14px] cursor-pointer'
                  >
                    Size Chart
                  </button>

                </div>

                <div className='flex flex-wrap gap-4'>

                  {sizes.map((size, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setSelectedSize(size)
                      }
                      className={`
                        h-[55px]
                        min-w-[70px]
                        px-5
                        rounded-[13px]
                        border
                        transition-all
                        duration-300
                        font-semibold
                        cursor-pointer
                        ${
                          selectedSize === size
                            ? 'bg-[#064312] text-white border-[#064312]'
                            : 'border-[#ddd] hover:border-[#064312]'
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}

                </div>

              </div>

              {/* DELIVERY */}

              <div className='mt-10 grid grid-cols-1 md:grid-cols-3 gap-4'>

                <div className='bg-[#f8f8f8] rounded-[18px] p-4'>
                  <MdOutlineLocalShipping className='text-[28px] text-[#064312]' />
                  <h4 className='font-semibold mt-3'>
                    Free Delivery
                  </h4>
                  <p className='text-[13px] text-[#666] mt-1'>
                    2-4 Days Delivery
                  </p>
                </div>

                <div className='bg-[#f8f8f8] rounded-[18px] p-4'>
                  <MdOutlineSecurity className='text-[28px] text-[#064312]' />
                  <h4 className='font-semibold mt-3'>
                    Secure Payment
                  </h4>
                  <p className='text-[13px] text-[#666] mt-1'>
                    100% Safe Checkout
                  </p>
                </div>

                <div className='bg-[#f8f8f8] rounded-[18px] p-4'>
                  <MdOutlineReplay className='text-[28px] text-[#064312]' />
                  <h4 className='font-semibold mt-3'>
                    Easy Returns
                  </h4>
                  <p className='text-[13px] text-[#666] mt-1'>
                    7 Days Return Policy
                  </p>
                </div>

              </div>

              {/* CART SECTION */}

              <div className='mt-10'>

                {qty === 0 ? (

                  <button
                    onClick={addToCart}
                    className='w-[300px] p-3 mx-auto rounded-[18px] bg-[#1d9836] hover:bg-[#04290c] transition text-white font-semibold text-[17px] flex justify-center items-center gap-3 cursor-pointer'
                  >
                    <FiShoppingBag className='text-[22px]' />
                    Add To Cart
                  </button>

                ) : (

                  <div className='flex justify-between w-[300px] items-center bg-[#067b1d] h-[60px] rounded-xl mx-auto px-5'>

                    <button
                      onClick={() =>
                        qty > 0 && setQty(qty - 1)
                      }
                      className='h-[42px] w-[42px] bg-[#ffffff] shadow-2xl rounded-full flex justify-center items-center cursor-pointer'
                    >
                      <FiMinus />
                    </button>

                    <h3 className='text-white text-[20px] font-bold'>
                      {qty}
                    </h3>

                    <button
                      onClick={() =>
                        qty < 5 && setQty(qty + 1)
                      }
                      className='h-[42px] w-[42px] rounded-full bg-white  flex justify-center items-center cursor-pointer'
                    >
                      <FiPlus />
                    </button>

                  </div>

                )}

              </div>

              {/* ACCORDION */}

              <div className='mt-12 border-t border-[#ececec] pt-8'>

                <h2 className='text-[24px] font-bold mb-6'>
                  Product Information
                </h2>

                <div className='flex flex-col gap-4'>

                  {accordionData.map((item, index) => (

                    <div
                      key={index}
                      className='border border-[#ececec] rounded-[20px] overflow-hidden'
                    >

                      <button
                        onClick={() =>
                          setAccordion(
                            accordion === index ? -1 : index
                          )
                        }
                        className='w-full flex justify-between items-center p-5 bg-white cursor-pointer'
                      >

                        <h3 className='font-semibold text-[17px]'>
                          {item.title}
                        </h3>

                        <FiChevronDown
                          className={`
                            text-[22px]
                            transition-all
                            duration-300
                            ${
                              accordion === index
                                ? 'rotate-180'
                                : ''
                            }
                          `}
                        />

                      </button>

                      <div
                        className={`
                          transition-all
                          duration-500
                          overflow-hidden
                          ${
                            accordion === index
                              ? 'max-h-[300px] p-5 pt-0'
                              : 'max-h-0'
                          }
                        `}
                      >

                        <p className='text-[15px] leading-[28px] text-[#666]'>
                          {item.content}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* SIZE MODAL */}

      {openSizeModal && (

        <div className='fixed inset-0 z-[99999] bg-[rgba(0,0,0,0.65)] backdrop-blur-sm flex justify-center items-center p-4'>

          <div className='bg-white w-full max-w-[700px] rounded-[30px] overflow-hidden'>

            <div className='flex justify-between items-center border-b border-[#eee] p-6'>

              <h2 className='text-[25px] font-bold'>
                Size Chart
              </h2>

              <button
                onClick={() =>
                  setOpenSizeModal(false)
                }
                className='h-[45px] w-[45px] rounded-full bg-[#f5f5f5] flex justify-center items-center cursor-pointer'
              >
                <IoClose className='text-[24px]' />
              </button>

            </div>

            <div className='p-6 overflow-auto'>

              <table className='w-full border-collapse'>

                <thead>

                  <tr className='bg-[#064312] text-white'>

                    <th className='p-4 text-left'>
                      Size
                    </th>

                    <th className='p-4 text-left'>
                      Chest
                    </th>

                    <th className='p-4 text-left'>
                      Waist
                    </th>

                    <th className='p-4 text-left'>
                      Length
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {[
                    ['S', '38', '30', '27'],
                    ['M', '40', '32', '28'],
                    ['L', '42', '34', '29'],
                    ['XL', '44', '36', '30'],
                    ['XXL', '46', '38', '31'],
                  ].map((item, index) => (

                    <tr
                      key={index}
                      className='border-b border-[#eee]'
                    >

                      <td className='p-4 font-semibold'>
                        {item[0]}
                      </td>

                      <td className='p-4'>
                        {item[1]}
                      </td>

                      <td className='p-4'>
                        {item[2]}
                      </td>

                      <td className='p-4'>
                        {item[3]}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      )}
    </>
  )
}