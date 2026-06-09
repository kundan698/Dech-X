'use client'
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast'
import { CiUser } from "react-icons/ci";
import { IoIosArrowForward } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
import { CgMail } from "react-icons/cg";
import { FaPhoneAlt } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";
import { SnitchContext } from '@/app/ContextApi/Context'
import 'animate.css'

export default function AuthLayout({ getLayout, setLayout }) {

  const { getLoginToken, SignInToken, setSignInToken } = useContext(SnitchContext)

  const [showModal, setShowModal] = useState(false)
  const [otpMode, setOtpMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [otpTimer, setOtpTimer] = useState(60)

  const [form, setForm] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    locations: '',
    otp: ''
  })

  /* useEffect(() => {
    if (SignInToken === '') {
      setShowModal(true)
    } else {
      setShowModal(false)
    }
  }, [SignInToken]) */

  useEffect(() => {
    if (!otpMode || otpTimer === 0) return
    const interval = setInterval(() => {
      setOtpTimer(t => t - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [otpMode, otpTimer])

  if (getLoginToken || !getLayout) return null

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

  const isRegisterValid =
    form.username.trim() &&
    emailRegex.test(form.email) &&
    form.phone.length === 10 &&
    form.password.length >= 8 &&
    form.locations.trim()

  const isOtpValid = form.otp.length === 6

  const passwordStrength = () => {
    const p = form.password
    if (p.length < 6) return { text: 'Weak', color: 'bg-red-500' }
    if (/[A-Z]/.test(p) && /\d/.test(p)) return { text: 'Strong', color: 'bg-green-600' }
    return { text: 'Medium', color: 'bg-yellow-500' }
  }

  const handleChange = e => {
    let { name, value } = e.target
    if (name === 'phone') value = value.replace(/\D/g, '').slice(0, 10)
    if (name === 'otp') value = value.replace(/\D/g, '').slice(0, 6)
    setForm({ ...form, [name]: value })
  }

  const submitRegister = async e => {
    e.preventDefault()
    if (!isRegisterValid) return
    setLoading(true)

    try {
      const res = await axios.post(
        'http://localhost:4444/websites/user-authentication/sign-up',
        form
      )
      toast.success(res.data.message)
      setOtpMode(true)
      setOtpTimer(60)
    } catch {
      toast.error('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const submitOTP = async e => {
    e.preventDefault()
    if (!isOtpValid) return
    setLoading(true)

    try {
      const res = await axios.post(
        'http://localhost:4444/websites/user-authentication/verify-otp',
        form
      )

      if (res.data.status === 1) {
        setSignInToken(res.data.token)
      }

      res.data.status === 1
        ? toast.success(res.data.message)
        : toast.error(res.data.message)

    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-right" />

      {showModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-md px-4">

          <div className="relative w-full max-w-6xl min-h-[700px] grid md:grid-cols-2 bg-white overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.35)] rounded-[40px]">

            {/* CLOSE */}
            <RxCross1
              onClick={() => setLayout(false)}
              className="absolute top-5 right-5 z-50 text-2xl cursor-pointer text-gray-700"
            />

            {/* LEFT PANEL */}
            <div className="relative bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] text-white flex items-center justify-center p-12">

              <div className="absolute right-[-60px] top-0 h-full w-[120px] bg-white rounded-l-[100%]" />

              <div className="relative z-10 text-center">
                <h2 className="text-5xl font-bold mb-6">Welcome</h2>
                <p className="text-lg text-gray-300 leading-8">
                  Join our premium fashion experience with secure
                  registration and instant OTP verification.
                </p>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="relative flex items-center justify-center p-10 bg-gray-50">

              <div className="absolute left-[-60px] top-0 h-full w-[120px] bg-slate-900 rounded-r-[100%]" />

              <div className="relative z-10 w-full max-w-md">
                <h3 className="text-3xl font-bold mb-8 text-gray-800">
                  {otpMode ? 'Verify OTP' : 'Create Account'}
                </h3>

                <form
                  onSubmit={otpMode ? submitOTP : submitRegister}
                  className="space-y-5"
                >
                  {!otpMode && (
                    <>
                      <Input icon={<CiUser />} name="username" placeholder="Full Name" value={form.username} onChange={handleChange} />
                      <Input icon={<CgMail />} name="email" placeholder="Email Address" value={form.email} onChange={handleChange} />
                      <Input icon={<FaPhoneAlt />} name="phone" placeholder="Mobile Number" value={form.phone} onChange={handleChange} />
                      <Input icon={<RiLockPasswordLine />} name="password" placeholder="Password" value={form.password} onChange={handleChange} />

                      {form.password && (
                        <div className="text-sm">
                          Password:
                          <span className={`ml-2 px-3 py-1 rounded-full text-white ${passwordStrength().color}`}>
                            {passwordStrength().text}
                          </span>
                        </div>
                      )}

                      <textarea
                        name="locations"
                        value={form.locations}
                        onChange={handleChange}
                        placeholder="Your Location"
                        className="w-full border rounded-2xl p-4 outline-none"
                      />
                    </>
                  )}

                  {otpMode && (
                    <>
                      <Input icon={<CiUser />} name="otp" placeholder="Enter OTP" value={form.otp} onChange={handleChange} />
                      <p className="text-sm text-gray-500">
                        OTP expires in <b>{otpTimer}s</b>
                      </p>
                    </>
                  )}

                  <button
                    disabled={loading || (!otpMode && !isRegisterValid) || (otpMode && !isOtpValid)}
                    className={`w-full py-4 rounded-2xl flex justify-center items-center gap-2 text-lg font-semibold transition
                    ${
                      loading || (!otpMode && !isRegisterValid) || (otpMode && !isOtpValid)
                        ? 'bg-gray-300 cursor-not-allowed'
                        : 'bg-slate-900 text-white hover:scale-[1.02]'
                    }`}
                  >
                    {loading ? 'Processing...' : otpMode ? 'Verify OTP' : 'Register'}
                    {!loading && <IoIosArrowForward />}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  )
}

/* INPUT */
const Input = ({ icon, ...props }) => (
  <div className="flex items-center bg-white rounded-2xl border px-4 h-14 shadow-sm">
    <span className="text-xl text-gray-500">{icon}</span>
    <input {...props} className="w-full px-3 outline-none bg-transparent" />
  </div>
)