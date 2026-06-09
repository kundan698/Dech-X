'use client'
import React, { useEffect, useState } from 'react'
import { CiHeart } from "react-icons/ci";
import Link from 'next/link';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

import {
  Hoodies_Data,
  JacketData,
  JeansData,
  ShirtImage,
  ShortsData,
  SweatersData,
  T_Shirt$CatData,
  TrousersData
} from './TabCatImage';

export default function TabData() {
  const [getTab, setTab] = useState('tab1')
  const [getAll, setAll] = useState([])
  const [getPath, setPath] = useState('')
  const [loading, setLoading] = useState(true)

  const TabCat_Data = [
    { id: 'tab1', label: 'All' },
    { id: 'tab2', label: 'Shirt' },
    { id: 'tab3', label: 'T-Shirt' },
    { id: 'tab4', label: 'Trouser' },
    { id: 'tab5', label: 'Jeans' },
    { id: 'tab6', label: 'Jacket' },
    { id: 'tab7', label: 'Sweaters' },
    { id: 'tab8', label: 'Hoodies' },
    { id: 'tab9', label: 'Shorts' },
  ]

  const Get_AllData = async () => {
    try {
      setLoading(true)
      const res = await axios.get(
        `http://localhost:4444/websites/casual-jeans-product/get-category`
      )

      if (res.data.status === 1) {
        setAll(res.data.data)
        setPath(res.data.path)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    Get_AllData()
  }, [])

  const TabDataMap = {
    tab1: getAll.map((item) => ({
      image: getPath + item.CategoryImage,
      label: item.CategoryName,
      price: '₹999',
      oldPrice: '₹1499',
      slug: item.slug,
      link: `/all-product-detail/${item.slug}`
    })),

    tab2: ShirtImage.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab3: T_Shirt$CatData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab4: TrousersData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab5: JeansData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab6: JacketData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab7: SweatersData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab8: Hoodies_Data.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    })),

    tab9: ShortsData.map(item => ({
      image: item.image,
      label: item.label,
      price: item.Price,
      link: `/product-details`
    }))
  }

  const currentProducts = TabDataMap[getTab] || []

  return (
    <div className='py-10'>

      {/* Heading */}
      <div className='relative mb-8'>
        <h2 className='text-center text-[28px] font-bold uppercase tracking-[2px]'>
          New & Popular
        </h2>

       
      </div>

      {/* Tabs */}
      <div className='overflow-x-auto no-scrollbar px-2'>
  <div className='max-w-[1000px] mx-auto flex gap-3 p-3 rounded-full min-w-max border border-[#ccc]'>

    {TabCat_Data.map((tab) => (
      <motion.button
        key={tab.id}
        onClick={() => setTab(tab.id)}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.03 }}
        className='relative px-5 py-2 rounded-xl text-[14px] font-medium uppercase whitespace-nowrap cursor-pointer overflow-hidden'
      >
        {/* Active BG */}
        {getTab === tab.id && (
          <motion.div
            layoutId='activeTab'
            className='absolute inset-0 rounded-full bg-gradient-to-r from-green-500 to-green-700'
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25
            }}
          />
        )}

        {/* Inactive BG */}
        {getTab !== tab.id && (
          <div className='absolute inset-0 rounded-full border-1 border-solid border-[#ccc]'></div>
        )}

        {/* Text */}
        <span
          className={`relative z-10 ${
            getTab === tab.id ? 'text-white' : 'text-black'
          }`}
        >
          {tab.label}
        </span>
      </motion.button>
    ))}

  </div>
</div>

      {/* Products */}
      <div className='mt-10 max-w-[1400px] mx-auto px-4'>

        {loading ? (
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5'>
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className='h-[370px] rounded-2xl bg-gray-200 animate-pulse'
              ></div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode='wait'>
            <motion.div
              key={getTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5'
            >

              {currentProducts.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className='group relative overflow-hidden rounded-3xl border border-[#e5e5e5] bg-[#ffffff] shadow-sm hover:shadow-2xl transition-all duration-500'
                >
                  {/* Image */}
                  <div className='relative overflow-hidden bg-[#ffffff]'>
                    <Link href={item.link}>
                      <img
                        src={item.image}
                        alt={item.label}
                        className='w-full h-[280px] object-cover transition-all duration-700 group-hover:scale-110'
                      />
                    </Link>

                    <div className='absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition duration-500'></div>

                    {/* Wishlist */}
                    <button className='absolute top-3 right-3 h-[42px] w-[42px] rounded-full bg-[white] flex justify-center items-center shadow-md hover:bg-black hover:text-white transition cursor-pointer'>
                      <CiHeart className='text-[22px]' />
                    </button>

                    {/* Badge */}
                    <div className='absolute top-3 left-3 bg-black text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-[2px]'>
                      New
                    </div>
                  </div>

                  {/* Content */}
                  <div className='p-4'>
                    <h3 className='text-[15px] font-semibold line-clamp-1'>
                      {item.label}
                    </h3>

                    <p className='text-[13px] text-gray-500 mt-1'>
                      Premium Collection
                    </p>

                    {/* Price */}
                    <div className='flex items-center gap-2 mt-3'>
                      <span className='text-[17px] font-bold'>
                        {item.price}
                      </span>

                      <span className='text-[13px] text-gray-400 line-through'>
                        {item.oldPrice || '₹1499'}
                      </span>

                      <span className='text-[12px] text-green-600 font-semibold'>
                        30% OFF
                      </span>
                    </div>

                    {/* Buttons */}
                    <div className='mt-4 flex gap-2'>
                      <Link href={item.link} className='w-full'>
                        <button className='h-[45px] w-full rounded-xl bg-[#162018] text-white text-[13px] uppercase tracking-[1px] hover:bg-black transition cursor-pointer'>
                          See Details
                        </button>
                      </Link>

                      <button className='h-[45px] min-w-[45px] rounded-xl border border-[#ddd] flex justify-center items-center hover:bg-black hover:text-white transition'>
                        +
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </div>
  )
}