'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation'

import {
  RxCross2,
} from "react-icons/rx"

import {
  BiSolidEdit
} from "react-icons/bi"

import {
  FaCheckCircle,
  FaShieldAlt
} from "react-icons/fa"

import {
  FiSmartphone
} from "react-icons/fi"

import {
  FaArrowRightLong
} from "react-icons/fa6"

import {
  IoFlashOutline
} from "react-icons/io5"

import {
  MdVerifiedUser
} from "react-icons/md"
import { SnitchContext } from '@/app/ContextApi/Context'

export default function Page() {

  const { setLoginToken, getLoginToken } = useContext(SnitchContext)

  const SEND_OTP_URL =
    process.env.NEXT_PUBLIC_SEND_OTP_URL ||
    'http://localhost:4444/websites/twallio-service/send-otp'

  const VERIFY_OTP_URL =
    process.env.NEXT_PUBLIC_VERIFY_OTP_URL ||
    'http://localhost:4444/websites/twallio-service/verify-otp'

  const router = useRouter()

  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [step, setStep] = useState('phone')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const inputRefs = useRef([])

  useEffect(() => {
    if (getLoginToken) {
      setTimeout(() => {
        router.push('/account')
      }, 2000)
    }
  }, [getLoginToken])

  // ================= PHONE =================


  /* Play Audio program while user verify otp */
   let playSounds = ()=>{
      let audio = new Audio('/Sounds/success-340660.mp3')
       audio.volume = 0.5
       audio.play().catch((error)={error})
   }
  
  /* Closed */

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10)

    setPhone(value)

    setError(
      value.length < 1
        ? 'Enter valid mobile number'
        : ''
    )
  }

  // ================= SEND OTP =================

  const sendOtp = async (e) => {

    e.preventDefault()

    if (phone.length !== 10) {
      setError('Enter valid mobile number')
      return
    }

    try {

      setIsLoading(true)

      const response = await fetch(SEND_OTP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phone })
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      setStep('otp')

      Swal.fire({
        icon: 'success',
        title: data.message || 'OTP Sent Successfully',
        timer: 1800,
        showConfirmButton: false
      })

    } catch (error) {

      Swal.fire({
        icon: 'error',
        title: error.message || 'Something went wrong',
        timer: 2000,
        showConfirmButton: false
      })

    } finally {
      setIsLoading(false)
    }
  }

  // ================= OTP =================

  const handleOtpChange = (value, index) => {

    if (!/^\d?$/.test(value)) return

    const newOtp = [...otp]

    newOtp[index] = value

    setOtp(newOtp)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpBackspace = (e, index) => {

    if (
      e.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // ================= VERIFY OTP =================

  const verifyOtp = async () => {

    const finalOtp = otp.join('')

    if (finalOtp.length !== 6) return

    try {

      setIsLoading(true)
      

      const response = await fetch(VERIFY_OTP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone,
          otp: finalOtp
        })
      })
     

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

     

      setLoginToken(data.token)

    } catch (error) {

      Swal.fire({
        icon: 'error',
        title: error.message || 'Verification Failed',
        timer: 2000,
        showConfirmButton: false
      })

    } finally {
      setIsLoading(false)
      playSounds()
    }
  }


  let [getValue, setValue] = useState("")
  useEffect(()=>{
     if(getValue) return
  },[getValue])
  let [Loading,setLoading] = useState(true)
  useEffect(()=>{
     if(Loading==true){
        setInterval(()=>{
          setLoading(false)
        },5000)
     }
  },[Loading])
  if(Loading){
     return(
      <>
       <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(217,116,116,0.98)]'>
  
  <div className='h-[70px] w-[70px] rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin'></div>

</div>
      </>
     )
  }

  return (

    <div className='min-h-screen relative overflow-hidden bg-[#03140F] flex items-center justify-center px-4 pt-24 pb-20'>

      {/* ================= BACKGROUND EFFECT ================= */}

      <div className='absolute w-[500px] h-[500px] bg-green-500/20 blur-[120px] rounded-full -top-20 -left-20'></div>

      <div className='absolute w-[400px] h-[400px] bg-emerald-400/20 blur-[120px] rounded-full bottom-0 right-0'></div>

      {/* ================= CARD ================= */}

      <div className='relative z-10 w-full max-w-md rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden animate-[login_.4s_ease]'>

        {/* TOP BAR */}

        <div className='flex items-center justify-between px-6 py-5 border-b border-white/10'>

          <div>
            <h2 className='text-white font-bold text-lg'>
              Secure Login
            </h2>

            <p className='text-gray-400 text-sm'>
              Fast & protected access
            </p>
          </div>

          <button
            type='button'
            onClick={() => router.push('/')}
            className='w-10 h-10 rounded-full bg-white/10 hover:bg-red-500 transition flex items-center justify-center text-white cursor-pointer'
          >
            <RxCross2 size={20} />
          </button>

        </div>

        {/* ================= SUCCESS ================= */}

        {getLoginToken ? (

          <div className='p-10 text-center'>

            <div className='w-24 h-24 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto'>

              <FaCheckCircle className='text-green-400 text-6xl' />

            </div>

            <h2 className='text-3xl font-bold text-white mt-6'>
              Login Successful
            </h2>

            <p className='text-gray-400 mt-3'>
              Redirecting to your dashboard...
            </p>

          </div>

        ) : step === 'phone' ? (

          // ================= PHONE STEP =================

          <div className='p-8'>

            <div className='text-center'>

              <div className='w-24 h-24 rounded-[30px] bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30'>

                <FiSmartphone className='text-white text-5xl' />

              </div>

              <h1 className='text-4xl font-black text-white mt-7 leading-tight'>
                Welcome User
              </h1>

              <p className='text-gray-400 mt-3 text-sm leading-6'>
                Enter your registered mobile number
                to receive a secure OTP verification code.
              </p>

            </div>

            {/* FEATURES */}

            <div className='grid grid-cols-3 gap-3 mt-8'>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <IoFlashOutline className='mx-auto text-yellow-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Fast Login
                </p>

              </div>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <FaShieldAlt className='mx-auto text-green-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Secure
                </p>

              </div>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <MdVerifiedUser className='mx-auto text-cyan-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Verified
                </p>

              </div>

            </div>

            {/* FORM */}

            <form onSubmit={sendOtp} className='mt-8'>

              <div className={`rounded-2xl border transition-all duration-300 overflow-hidden
              
                ${error
                  ? 'border-red-500'
                  : 'border-white/10 focus-within:border-green-500'
                }
              `}>

                <div className='flex items-center px-5 h-16 bg-white/5'>

                  <span className='text-white font-semibold mr-4 text-lg'>
                    +91
                  </span>

                  <input
                    type='text'
                    autoFocus
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder='Enter mobile number'
                    className='w-full bg-transparent outline-none text-white text-lg placeholder:text-gray-500'
                  />

                </div>

              </div>

              {error && (
                <p className='text-red-400 text-sm mt-3'>
                  {error}
                </p>
              )}

              <button
                type='submit'
                disabled={phone.length !== 10 || isLoading}
                className='w-full h-16 rounded-2xl mt-7 bg-gradient-to-r from-green-500 to-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-white font-bold flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer shadow-2xl shadow-green-500/20'
              >

                {isLoading ? 'Sending OTP...' : 'Continue'}

                <FaArrowRightLong />

              </button>

            </form>

          </div>

        ) : (

          // ================= OTP STEP =================

          <div className='p-8'>

            <div className='text-center'>

              <div className='w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-2xl shadow-green-500/30'>

                {phone.slice(6)}

              </div>

              <h2 className='text-4xl font-black text-white mt-6'>
                Verify OTP
              </h2>

              <p className='text-gray-400 mt-3 text-sm leading-6'>
                We have sent a secure 6 digit verification code
                to your registered mobile number.
              </p>

              <div className='flex items-center justify-center gap-2 mt-4'>

                <p className='text-white font-semibold'>
                  +91 {phone}
                </p>

                <BiSolidEdit
                  onClick={() => {
                    setStep('phone')
                    setOtp(Array(6).fill(''))
                  }}
                  className='text-green-400 cursor-pointer text-xl'
                />

              </div>

            </div>

            {/* OTP BOX */}

            <div className='flex justify-between gap-2 mt-10'>

              {otp.map((digit, index) => (

                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type='text'
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handleOtpChange(e.target.value, index)
                  }
                  onKeyDown={(e) =>
                    handleOtpBackspace(e, index)
                  }
                  className='w-14 h-16 rounded-2xl bg-white/5 border border-white/10 text-center text-white text-2xl font-bold outline-none focus:border-green-500 transition-all'
                />

              ))}

            </div>

            {/* VERIFY BTN */}

            <button
              onClick={verifyOtp}
              disabled={otp.join('').length !== 6 || isLoading}
              className='w-full h-16 rounded-2xl mt-10 bg-gradient-to-r from-green-500 to-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-white font-bold disabled:opacity-50 cursor-pointer shadow-2xl shadow-green-500/20'
            >

              {isLoading
                ? 'Verifying...'
                : 'Verify & Continue'
              }

            </button>

            {/* FOOTER */}

            <div className='mt-7 text-center'>

              <p className='text-gray-400 text-sm'>

                Didn’t receive the code?

                <span
                  onClick={() => {
                    setStep('phone')
                    setOtp(Array(6).fill(''))
                  }}
                  className='text-green-400 ml-2 cursor-pointer font-semibold'
                >
                  Resend OTP
                </span>

              </p>

              <div className='flex items-center justify-center gap-2 mt-5 text-xs text-gray-500'>

                <FaShieldAlt />

                <span>
                  End-to-end encrypted authentication
                </span>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}