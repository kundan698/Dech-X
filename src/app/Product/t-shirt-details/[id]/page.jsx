'use client'
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { SnitchContext } from '@/app/ContextApi/Context'
import toast, { Toaster } from 'react-hot-toast'
import confetti from 'canvas-confetti'
import { TbTruckDelivery } from "react-icons/tb"
import {
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiCheckCircle,
  FiChevronDown,
} from 'react-icons/fi'

import SizeModal from '@/app/Modal/Location/SizeChart/SizeModal'
import StoresModal from '@/app/Modal/StoresShop/StoresModal'
import User from '@/app/Modal/UserModal/User'
import CartModals from '@/app/Modal/CartModal/CartModals'

export default function Page() {
  const { Cart, setCart, getLoginToken } = useContext(SnitchContext)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const [activeImage, setActiveImage] = useState('')
  const [fade, setFade] = useState(true)

  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)

  const [showSize, setShowSize] = useState(false)
  const [showStore, setShowStore] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showCartModal, setShowCartModal] = useState(false)

  const [openAcc, setOpenAcc] = useState(null)

  const params = useParams()
  const id = params.id

  // fetch product
  useEffect(() => {
    setLoading(true)

    axios
      .get('http://localhost:4444/admin/top-product/find-top-product')
      .then((res) => {
        const found = res.data.data.find((p) => p._id === id)

        if (found) {
          setProduct(found)
          setActiveImage(found.ProductGallery?.[0] || found.ProductImage?.[0] || '')
          setSelectedColor(found.Color?.[0] || null)
          setSelectedSize(found.Size?.[0] || null)
        }
      })
      .catch(() => {
        toast.error('Product not found')
      })
      .finally(() => setLoading(false))
  }, [id])

  // auto image slider
  useEffect(() => {
    if (!product?.ProductGallery?.length) return

    const interval = setInterval(() => {
      setFade(false)

      setTimeout(() => {
        setActiveImage((prev) => {
          const currentIndex = product.ProductGallery.indexOf(prev)
          return product.ProductGallery[
            (currentIndex + 1) % product.ProductGallery.length
          ]
        })

        setFade(true)
      }, 200)
    }, 3000)

    return () => clearInterval(interval)
  }, [product])

  // current cart item
  const cartItem = Cart.find((item) => item.id === product?._id)

  // sound
  const playSound = () => {
    const sound = new Audio('/Sounds/success-340660.mp3')
    sound.volume = 0.5
    sound.play()
  }

  // add to cart
  const addToCart = () => {
    if (!getLoginToken) {
      setShowLogin(true)
      return
    }

    if (!selectedSize) {
      toast.error('Select size first')
      return
    }

    if (!selectedColor) {
      toast.error('Select color first')
      return
    }

    const obj = {
      id: product._id,
      ProductName: product.ProductName,
      Price: product.price,
      ProductImage: `http://localhost:4444/Uploads-Image/Top-Product/${activeImage}`,
      QTY: 1,
      size: selectedSize,
      color: selectedColor,
    }

    setCart([...Cart, obj])

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    })

    toast.success('Added to Cart 🎉')
    playSound()
    setShowCartModal(true)
  }

  // increase qty
  const increaseQty = () => {
    const updated = Cart.map((item) =>
      item.id === product._id && item.QTY < 5
        ? { ...item, QTY: item.QTY + 1 }
        : item
    )
    setCart(updated)
  }

  // decrease qty
  const decreaseQty = () => {
    const currentItem = Cart.find((item) => item.id === product._id)

    if (currentItem.QTY === 1) {
      setCart(Cart.filter((item) => item.id !== product._id))
    } else {
      const updated = Cart.map((item) =>
        item.id === product._id
          ? { ...item, QTY: item.QTY - 1 }
          : item
      )
      setCart(updated)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-semibold">
        Loading Product...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-semibold">
        Product Not Found
      </div>
    )
  }

  return (
    <>
      {showCartModal && (
        <CartModals getCart={showCartModal} setCartModal={setShowCartModal} />
      )}

      {showLogin && <User />}
      {showSize && <SizeModal getChart={showSize} setChart={setShowSize} />}
      {showStore && <StoresModal getShop={showStore} setShop={setShowStore} />}

      <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-7xl mx-auto">

          {/* LEFT IMAGE */}
          <div className="flex flex-col md:flex-row gap-4">

            {/* THUMBNAILS */}
            <div className="flex md:flex-col gap-3 overflow-auto">
              {product.ProductGallery?.map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:4444/Uploads-Image/Top-Product/${img}`}
                  alt="thumb"
                  onClick={() => {
                    setFade(false)
                    setTimeout(() => {
                      setActiveImage(img)
                      setFade(true)
                    }, 150)
                  }}
                  className={`w-20 h-20 object-cover rounded-xl border-2 cursor-pointer ${
                    activeImage === img
                      ? 'border-green-600'
                      : 'border-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* MAIN IMAGE */}
            <div className="flex-1 bg-white rounded-3xl p-4 shadow-sm border">
              <img
                src={`http://localhost:4444/Uploads-Image/Top-Product/${activeImage}`}
                alt="product"
                className={`w-full h-[350px] md:h-[550px] object-cover rounded-2xl transition-opacity duration-500 ${
                  fade ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>

          {/* RIGHT DETAILS */}
          <div className="sticky top-6 self-start">

            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              In Stock
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mt-4">
              {product.ProductName}
            </h1>

            <p className="text-3xl font-bold text-black mt-3">
              ₹{product.price}
            </p>

            {/* COLORS */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg">Select Color</h4>

              <div className="flex flex-wrap gap-3 mt-3">
                {product.Color?.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl border font-medium ${
                      selectedColor === color
                        ? 'bg-black text-white'
                        : 'bg-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* SIZES */}
            <div className="mt-6">
              <div className="flex justify-between">
                <h4 className="font-semibold text-lg">Select Size</h4>

                <button
                  onClick={() => setShowSize(true)}
                  className="text-sm underline"
                >
                  Size Chart
                </button>
              </div>

              <div className="flex flex-wrap gap-3 mt-3">
                {product.Size?.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2 rounded-xl border font-medium ${
                      selectedSize === size
                        ? 'bg-green-700 text-white'
                        : 'bg-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* DELIVERY */}
            <div className="flex items-center gap-3 mt-6 bg-white p-4 rounded-2xl border shadow-sm">
              <TbTruckDelivery size={22} />
              <span className="font-medium">Free Delivery Available</span>
            </div>

            {/* CART BUTTON */}
            <div className="mt-8">

              {!cartItem ? (
                <button
                  onClick={addToCart}
                  className="w-full bg-black text-white py-4 rounded-2xl flex justify-center items-center gap-3 font-semibold hover:opacity-90"
                >
                  <FiShoppingCart />
                  Add To Cart
                </button>
              ) : (
                <div className="flex justify-center">
                  <div className="flex items-center bg-green-700 text-white rounded-2xl overflow-hidden">

                    <button
                      onClick={decreaseQty}
                      className="px-5 py-4 hover:bg-green-800"
                    >
                      <FiMinus />
                    </button>

                    <span className="px-8 font-semibold">
                      {cartItem.QTY}
                    </span>

                    <button
                      onClick={increaseQty}
                      className="px-5 py-4 hover:bg-green-800"
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* ACCORDION */}
            <div className="mt-8 bg-white rounded-2xl border overflow-hidden">
              {['Details', 'Delivery', 'Return Policy'].map((title, i) => (
                <div key={i} className="border-b">

                  <button
                    onClick={() => setOpenAcc(openAcc === i ? null : i)}
                    className="w-full flex justify-between items-center p-4 font-semibold"
                  >
                    {title}
                    <FiChevronDown
                      className={`transition-transform ${
                        openAcc === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openAcc === i ? 'max-h-40 p-4' : 'max-h-0'
                    }`}
                  >
                    <p className="text-gray-600 text-sm">
                      This is {title} information for this product.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* STORE BUTTONS */}
            <div className="grid grid-cols-2 gap-4 mt-6">

              <button
                onClick={() => setShowStore(true)}
                className="border py-3 rounded-2xl font-medium hover:bg-gray-50"
              >
                Shop Nearby
              </button>

              <button
                onClick={() => setShowStore(true)}
                className="border py-3 rounded-2xl font-medium hover:bg-gray-50"
              >
                Check Availability
              </button>

            </div>

          </div>
        </div>
      </div>

      <Toaster position="bottom-center" />
    </>
  )
}