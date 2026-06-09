'use client'
import React, { useContext, useEffect, useState } from 'react'
import 'animate.css'
import { RxCross1, RxCross2 } from "react-icons/rx"
import { MdOutlineMyLocation } from "react-icons/md"
import { SnitchContext } from '@/app/ContextApi/Context'
import { IoSearchOutline } from "react-icons/io5"
import { GoPlus, GoHome } from "react-icons/go"
import { RiArrowRightSLine } from "react-icons/ri"
import LocationInformation from './LocationInformation'

export default function LocationModal({ getLocation, setLocation }) {

  const { getAddresses, setAddresses } = useContext(SnitchContext)

  const [getWait, setWait] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [focus, setFocus] = useState(false)
  const [getLocInfo, setLocInfo] = useState(false)

  useEffect(() => {
    const savedLocation = localStorage.getItem("user_location")

    if (!savedLocation) {
      setLocation(true)
    } else {
      setLocation(true)
      setAddresses(JSON.parse(savedLocation))
    }
  }, [])

  const GetJioLocation = () => {
    if (!navigator.geolocation) {
      setError("Browser not supported")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude
        const lon = pos.coords.longitude
        fetchNominatim(lat, lon)
      },
      () => {
        setError("Permission denied ❌")
      }
    )
  }

  const fetchNominatim = async (lat, lon) => {
    setWait(true)

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      )

      const data = await res.json()

      const locationData = {
        pincode: data.address.postcode,
        address: data.display_name,
        state: data.address.state || ''
      }

      setAddresses(locationData)
      localStorage.setItem("user_location", JSON.stringify(locationData))
      setLocation(false)

    } catch (err) {
      setError("Failed to fetch location")
    } finally {
      setWait(false)
    }
  }

  if (!getLocation) return null

  return (
    <>
      {getLocInfo && (
        <LocationInformation
          getLocInfo={getLocInfo}
          setLocInfo={setLocInfo}
        />
      )}

      <div className='fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm'></div>

      <div className='fixed z-[9999] top-0 md:top-[8%] left-[0%] md:left-[50%] md:translate-x-[-50%] w-[720px] md:w-[520px] h-screen md:h-auto bg-white md:rounded-2xl animate__animated animate__fadeInUp overflow-y-auto pb-[80px] md:pb-0'>

        {/* Header */}
        <div className='sticky top-0 bg-white z-20 border-b border-[#ddd] px-4 py-4 flex items-center justify-between'>
          <h2 className='text-[16px] font-semibold text-[#333]'>Select Location</h2>
          <RxCross1
            className='text-[20px] cursor-pointer'
            onClick={() => setLocation(false)}
          />
        </div>

        {/* Search */}
        <div className='p-4 bg-[#f7f7f7]'>
          <div className={`
            flex items-center gap-3 bg-white px-4 py-3 rounded-full transition-all duration-300
            ${focus ? 'border border-green-500 shadow-md' : 'border border-gray-300'}
          `}>
            <IoSearchOutline
              className={`${focus ? 'text-green-500' : 'text-gray-400'}`}
              size={20}
            />

            <input
              type="text"
              placeholder="Search a new address"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              className="w-full outline-none bg-transparent text-[14px]"
            />

            {query && (
              <button onClick={() => setQuery('')}>
                <RxCross2 className='text-gray-400 text-[18px]' />
              </button>
            )}
          </div>
        </div>

        {/* Current Location Card */}
        <div className='p-4'>
          <div className='bg-white border rounded-xl shadow-sm overflow-hidden'>

            <div className='p-4 flex flex-col md:flex-row md:items-center gap-4'>

              <div className='flex items-start gap-3 flex-1'>
                <MdOutlineMyLocation className='text-[24px] text-green-600 mt-1' />

                <div>
                  <p className='text-[15px] font-semibold text-green-600'>
                    Use My Current Location
                  </p>

                  <p className='text-[12px] text-gray-500'>
                    Enable your current location for better services
                  </p>

                  {getAddresses && (
                    <p className='text-[12px] text-gray-700 mt-1'>
                      <strong>{getAddresses.pincode}</strong>
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={GetJioLocation}
                className={`px-5 py-2 rounded-lg text-[14px] font-medium border
                ${getWait
                    ? 'border-green-400 text-green-500'
                    : 'border-green-600 text-green-700'
                  }`}
              >
                {getWait ? "Waiting..." : "Enable"}
              </button>
            </div>

            {/* Add Address */}
            <div
              onClick={() => setLocInfo(!getLocInfo)}
              className='border-t cursor-pointer p-4 flex justify-between items-center'
            >
              <div className='flex gap-3 items-center text-green-600'>
                <GoPlus className='text-[20px]' />
                <p className='text-[14px] font-medium'>Add New Address</p>
              </div>

              <RiArrowRightSLine className='text-[22px] text-green-600' />
            </div>
          </div>
        </div>

        {/* Button */}
        {!getAddresses && (
          <div className='px-4'>
            <button
              onClick={GetJioLocation}
              className={`w-full py-3 rounded-xl text-white font-semibold
              ${getWait ? 'bg-green-400' : 'bg-green-500 hover:bg-green-600'}`}
            >
              {getWait ? "Detecting..." : "Use Current Location"}
            </button>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className='text-red-500 text-sm px-4 mt-3'>{error}</p>
        )}

        {/* Saved Address */}
        {getAddresses?.address && (
          <div className='p-4'>
            <p className='font-semibold text-[15px] mb-3'>Saved Address</p>

            <div className='bg-white border rounded-xl p-4 flex gap-4 shadow-sm'>
              <GoHome className='text-[28px] text-green-600' />

              <div>
                <p className='text-[14px] font-semibold text-green-600'>Home</p>
                <p className='text-[12px] text-gray-500 leading-5'>
                  {getAddresses.address}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}