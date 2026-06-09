'use client'

import React, { useEffect, useState } from 'react'
import { RxCross2, RxCross1 } from 'react-icons/rx'
import { TfiSearch } from 'react-icons/tfi'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function SearchPage({setSearchModal,getSearchModal}) {

  const Router = useRouter()

  // =========================
  // STATES
  // =========================
  const [searchValue, setSearchValue] = useState('')
  const [getTop, setTop] = useState([])
  const [getFeatures, setFeatures] = useState([])
  const [loading, setLoading] = useState(false)
  const [getTrue,setTrue] = useState(false)

  // =========================
  // PLACEHOLDER DATA
  // =========================
  const placeholders = [
    '"FORMAL SHIRT"',
    '"JEANS"',
    '"T-SHIRT"',
    '"SHOES"',
    '"TOP PRODUCT"'
  ]

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)


  // =========================
  // PLACEHOLDER ANIMATION
  // =========================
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


  // =========================
  // TOP CATEGORY API
  // =========================
  const TopCatData = async (searchData = {}) => {

    try {

      const response = await axios.get(
        'http://localhost:4444/websites/top-products/find-top-category',
        {
          params: searchData
        }
      )

      const finalRes = response.data

      if (finalRes.status === 1) {
        setTop(finalRes.data)
      }

    } catch (error) {
      console.log(error)
    }

  }


  // =========================
  // FEATURE CATEGORY API
  // =========================
  const FeatureData = async (searchData = {}) => {

    try {

      const response = await axios.get(
        'http://localhost:4444/websites/feature-product/find-feature-category',
        {
          params: searchData
        }
      )

      const finalRes = response.data

      if (finalRes.status === 200) {
        setFeatures(finalRes.data)
      }

    } catch (error) {
      console.log(error)
    }

  }


  // =========================
  // FIRST LOAD
  // =========================
  useEffect(() => {

    TopCatData()
    FeatureData()

  }, [])


  // =========================
  // SEARCH API CALL
  // =========================
  const SearchAPI = async () => {

    try {

      setLoading(true)

      const obj = {
        search: searchValue
      }

      await Promise.all([
        TopCatData(obj),
        FeatureData(obj)
      ])

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }

  }


  // =========================
  // DEBOUNCE SEARCH
  // =========================
  useEffect(() => {

    const timer = setTimeout(() => {

      if (searchValue.trim() !== '') {
        SearchAPI()
      } else {
        TopCatData()
        FeatureData()
      }

    }, 400)

    return () => clearTimeout(timer)

  }, [searchValue])


  // =========================
  // INPUT CHANGE
  // =========================
  const SearchingData = (e) => {
    setSearchValue(e.target.value)
  }
  let [getLoad,setLoad] = useState(true)
  let Loadings = ()=>{
     setInterval(()=>{
        setLoad(
        false)
     },8000)
  }
  useEffect(()=>{
      Loadings()
  },[getLoad])


  return (
    <div className='w-full max-h-screen bg-[#f5f5f5] overflow-hidden'>

      {/* HEADER */}
      <div className='w-full h-[70px] bg-white shadow-sm flex items-center justify-between px-5 sticky top-0 z-50'>

        <h1 className='text-[20px] font-bold'>
          Search Products
        </h1>

        <button>
          <RxCross2 onClick={()=>setSearchModal(false)} className='text-[26px] cursor-pointer' />
        </button>

      </div>


      {/* SEARCH BOX */}
      <div className='w-full bg-white py-5 px-4 border-b sticky top-[70px] z-40'>

        <div className='max-w-2xl mx-auto'>

          <div className='flex items-center gap-3 h-[55px] bg-[#fafafa] border-2 border-gray-200 focus-within:border-black rounded-2xl px-4 transition-all duration-300 overflow-hidden'>

            <TfiSearch className='text-[22px] text-gray-500' />

            <input
              type='text'
              value={searchValue}
              onChange={SearchingData}
              placeholder=''
              className='w-full h-full bg-transparent outline-none text-[15px]'
            />


            {/* ANIMATED PLACEHOLDER */}
            {
              !searchValue && (
                <span
                  className={`absolute ml-9 text-[14px] text-gray-500 pointer-events-none transition-all duration-500 ${
                    animate
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-5 opacity-0'
                  }`}
                >
                  Search {placeholders[index]}
                </span>
              )
            }


            {/* CLEAR BUTTON */}
            {
              searchValue && (
                <button
                  type='button'
                  onClick={() => {
                    setSearchValue('')
                    TopCatData()
                    FeatureData()
                  }}
                >
                  <RxCross1 className='text-[22px] text-gray-500 hover:text-black cursor-pointer' />
                </button>
              )
            }

          </div>

        </div>

      </div>


      {/* MAIN SECTION */}
      <div className='max-w-7xl mx-auto px-4 py-8'>


        {/* SEARCH SUGGESTION */}
        {
          searchValue && (
            <div className='bg-white rounded-2xl shadow-md p-5 mb-8'>

              <div className='flex items-center justify-between mb-5'>
                <h1 className='text-[20px] font-bold'>
                  Search Suggestions
                </h1>

                {
                  loading && (
                    <p className='text-sm text-gray-500'>
                      Searching...
                    </p>
                  )
                }
              </div>


              <div className='flex flex-wrap gap-4'>

                {
                  getFeatures.length > 0 ? (

                    getFeatures.map((items, index) => {

                      return (
                        <button
                          key={index}
                          type='button'
                          onClick={() => Router.push(`/featured-category/${items.slug}`)}
                          className='px-5 py-2 rounded-full border bg-[#fafafa] hover:bg-black hover:text-white transition-all duration-300 shadow-sm cursor-pointer'
                        >
                          {items.CategoryName}
                        </button>
                      )

                    })

                  ) : (

                    <div className='text-gray-500'>
                       {getLoad==true ? 

                        <>
                        <p>Loading....</p>
                        
                        </>
                       
                         :

                         <>

                          <p>No Data found</p>
                         
                         </>
                       }
                    </div>

                  )
                }

              </div>

            </div>
          )
        }


        {/* TOP SEARCHES */}
        <div className='bg-white rounded-2xl shadow-md p-5 mb-8'>

          <h1 className='text-[22px] font-bold mb-5'>
            Top Searches
          </h1>

          <div className='flex flex-wrap gap-4'>

            {
              getTop.map((items, index) => {

                return (
                  <button
                    key={index}
                    type='button'
                    onClick={() => Router.push(`/Products/top-products/${items.slug}`)}
                    className='px-5 py-2 rounded-full border bg-[#fafafa] hover:bg-black hover:text-white transition-all duration-300 shadow-sm cursor-pointer'
                  >
                    {items.CategoryName}
                  </button>
                )

              })
            }

          </div>

        </div>


        {/* TRENDING PRODUCTS */}
        <div>

          <div className='flex items-center justify-between mb-6'>

            <h1 className='text-[24px] font-bold'>
              Trending Products
            </h1>

            <p className='text-gray-500 text-sm'>
              {getTop.length} Products Found
            </p>

          </div>


          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5'>

            {
              getTop.length > 0 ? (

                getTop.map((item, i) => (

                  <div
                    key={i}
                    className='bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer group'
                  >

                    <div className='h-[220px] bg-gray-100 overflow-hidden'>

                      <img
                        src={item.image}
                        alt='product'
                        className='w-full h-full object-cover group-hover:scale-105 transition-all duration-500'
                      />

                    </div>


                    <div className='p-4'>

                      <h1 className='text-[15px] font-semibold line-clamp-1'>
                        {item.name}
                      </h1>

                      <p className='text-[13px] text-gray-500 mt-1'>
                        {item.CategoryName}
                      </p>

                      <h2 className='text-[17px] font-bold mt-3'>
                        ₹{item.price}
                      </h2>

                    </div>

                  </div>

                ))

              ) : (

                [...Array(10)].map((_, i) => (

                  <div
                    key={i}
                    className='bg-white rounded-2xl overflow-hidden shadow-md animate-pulse'
                  >

                    <div className='h-[220px] bg-gray-200'></div>

                    <div className='p-4'>

                      <div className='h-4 bg-gray-200 rounded mb-3'></div>

                      <div className='h-3 bg-gray-200 rounded w-[70%] mb-3'></div>

                      <div className='h-5 bg-gray-200 rounded w-[40%]'></div>

                    </div>

                  </div>

                ))

              )
            }

          </div>

        </div>

      </div>

    </div>
  )
}
