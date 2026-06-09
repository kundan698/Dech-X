'use client'
import React, { useContext, useEffect, useState } from 'react'
import { CiUser } from "react-icons/ci"
import { TfiSearch } from "react-icons/tfi"
import { BsBagHeart } from "react-icons/bs"
import { RxCross1 } from "react-icons/rx"
import { AiOutlineHome } from "react-icons/ai"
import { IoIosHeartEmpty } from "react-icons/io"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SnitchContext } from '../ContextApi/Context'
import MenuCategory from '../Modal/MenuCategory'
import User from '../Modal/UserModal/User'
import SearchPage from '../Modal/SearchingBox/SearchModal'

import Images from '@/app/Images/download (1).svg'
import Image1 from '@/app/Images/download (2).svg'
import Image2 from '@/app/Images/download.svg'
import Profile from '@/app/Images/download (5).svg'

export default function Header() {
  const router = useRouter()

  const {
    Cart,
    getLoginToken,
    Wishlist,
  } = useContext(SnitchContext)

  const [mobileMenu, setMobileMenu] = useState(false)
  const [getMenu, setMenu] = useState(false)
  const [getUser, setUser] = useState(false)
  const [getSearchModal, setSearchModal] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  const placeholders = [
    '"FORMAL SHIRT"',
    '"JEANS"',
    '"T-SHIRT"',
    '"SHOES"',
    '"TOP-PRODUCT"'
  ]

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    if (searchValue) return

    const interval = setInterval(() => {
      setAnimate(false)

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % placeholders.length)
        setAnimate(true)
      }, 300)

    }, 2500)

    return () => clearInterval(interval)
  }, [searchValue])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 200)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      {getUser && <User getUser={getUser} setUser={setUser} />}
      {getMenu && <MenuCategory getMenu={getMenu} setMenu={setMenu} />}

      {getSearchModal && (
        <SearchPage
          getSerchModal={getSearchModal}
          setSearchModal={setSearchModal}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-[78%] bg-white z-[9999] transform transition-all duration-300 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between items-center p-4 border-b">
          <p className="font-bold text-[18px]">Menu</p>
          <RxCross1
            onClick={() => setMobileMenu(false)}
            className="cursor-pointer text-[20px]"
          />
        </div>

        <div className="p-4 space-y-5">

          {!getLoginToken ? (
            <div
              onClick={() => {
                setUser(true)
                setMobileMenu(false)
              }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <CiUser className="text-[22px]" />
              <span>Login / Signup</span>
            </div>
          ) : (
            <div
              onClick={() => router.push('/account')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <CiUser className="text-[22px]" />
              <span>My Account</span>
            </div>
          )}

          <div
            onClick={() => router.push('/Check-Out/checkout')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <BsBagHeart className="text-[22px]" />
            <span>Cart ({Cart?.length || 0})</span>
          </div>

          <div
            onClick={() => {
              setMenu(true)
              setMobileMenu(false)
            }}
            className="cursor-pointer"
          >
            Categories
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/40 z-[9998]"
        />
      )}

      {/* Header */}
      <nav className={`bg-white fixed top-0 w-full z-20 border-b border-[#ccc] shadow-lg transition-all duration-300 ${scrolled ? 'animate__animated animate__fadeInDownBig' : ''}`}>
        <div className="max-w-screen-xl mx-auto flex items-center justify-between px-3 md:px-6 py-3">

          {/* Left */}
          <div className="flex items-center gap-4">

            {/* Mobile Menu */}
            <img
              onClick={() => setMobileMenu(true)}
              className="w-[22px] cursor-pointer md:hidden"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            {/* Desktop Menu */}
            <img
              onClick={() => setMenu(!getMenu)}
              className="w-[22px] cursor-pointer hidden md:block"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48bGluZSB5MT0iNSIgeDI9IjI0IiB5Mj0iNSIgc3Ryb2tlPSJibGFjayI+PC9saW5lPjxsaW5lIHkxPSIxMyIgeDI9IjI0IiB5Mj0iMTMiIHN0cm9rZT0iI0UxNkU1MCI+PC9saW5lPjxsaW5lIHkxPSIyMSIgeDI9IjI0IiB5Mj0iMjEiIHN0cm9rZT0iYmxhY2siPjwvbGluZT48L3N2Zz4="
            />
          </div>

          {/* Logo */}
          <Link href="/">
            <img
              src="https://www.dechx.in/cdn/shop/files/5.png"
              className="w-[100px] md:w-[130px]"
            />
          </Link>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">

            {/* Search */}
            <div className="flex items-center pl-3 gap-2 border h-[42px] w-[280px] relative overflow-hidden">
              <TfiSearch className="text-[25px]" />

              <input
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onClick={() => setSearchModal(!getSearchModal)}
                className="w-full outline-none text-sm bg-transparent"
              />

              {!searchValue && (
                <span
                  className={`absolute left-10 text-sm text-[#000] pointer-events-none transition-all duration-500
                  ${animate ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                >
                  Search {placeholders[index]}
                </span>
              )}

              {searchValue && (
                <RxCross1
                  onClick={() => setSearchValue("")}
                  className="text-[20px] cursor-pointer text-gray-500 mx-[20px]"
                />
              )}
            </div>

            {/* User */}
            {getLoginToken ? (
              <img
                src={Profile.src}
                onClick={() => router.push('/account')}
                className="cursor-pointer h-[25px] w-[25px]"
              />
            ) : (
              <img
                src={Image1.src}
                onClick={() => router.push('/customer/login')}
                className="cursor-pointer" 
              />
            )}

            {/* Cart */}
            <div className="relative">
              <Link href="/Check-Out/checkout">
                <img src={Images.src} alt="" />
              </Link>

              {Cart?.length > 0 && (
                <h4 className="absolute h-[20px] w-[20px] rounded-full top-[-1px] right-[-11px] text-center text-[10px] font-semibold">
                  {Cart.length}
                </h4>
              )}
            </div>

            {/* Wishlist */}
            {Wishlist.length >= 1 && (
              <div className='relative mx-3'>
                <div className='absolute right-[-2px] top-[-2px] text-[10px]'>
                  {Wishlist.length}
                </div>
                <img
                  onClick={() => router.push('/Check-Out/wishlist')}
                  src={Image2.src}
                  alt=""
                  className='cursor-pointer'
                />
              </div>
            )}
          </div>

          
          {/* Mobile Search */}
          <div className="md:hidden">
            <TfiSearch
              className="text-[22px] cursor-pointer"
              onClick={() => setSearchModal(!getSearchModal)}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg z-[999] md:hidden">
        <div className="grid grid-cols-4 py-2">

          {/* Home */}
          <div
            onClick={() => router.push('/')}
            className="flex flex-col items-center cursor-pointer"
          >
            <AiOutlineHome className="text-[22px]" />
            <span className="text-[11px]">Home</span>
          </div>

          {/* Wishlist */}
          <div
            onClick={() => router.push('/Check-Out/wishlist')}
            className="flex flex-col items-center relative cursor-pointer"
          >
            <IoIosHeartEmpty className="text-[22px]" />

            {Wishlist?.length > 0 && (
              <span className="absolute top-0 right-[28%] text-[9px]">
                {Wishlist.length}
              </span>
            )}

            <span className="text-[11px]">Wishlist</span>
          </div>

          {/* Cart */}
          <div
            onClick={() => router.push('/Check-Out/checkout')}
            className="flex flex-col items-center relative cursor-pointer"
          >
            <BsBagHeart className="text-[22px]" />

            {Cart?.length > 0 && (
              <span className="absolute top-0 right-[28%] text-[9px]">
                {Cart.length}
              </span>
            )}

            <span className="text-[11px]">Cart</span>
          </div>

          {/* User */}
        

        </div>
      </div>
    </>
  )
}