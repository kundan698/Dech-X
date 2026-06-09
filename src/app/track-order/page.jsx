'use client'
import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { SnitchContext } from '../ContextApi/Context'
import { CiMenuFries, CiUser } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";
import { BsBagHeart } from "react-icons/bs";

export default function OrderStatusPage() {
  const { getAddresses, Cart } = useContext(SnitchContext);

  const [showSticky, setShowSticky] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /* Sticky Header */
  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* TRACK ORDER HANDLER */
  const handleTrackOrder = async () => {
    if (!trackingNumber) {
      setError('Please enter tracking number');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setTrackingData(null);

      const res = await axios.post(
        'http://localhost:4444/websites/track-order/view-status',
        { trackingNumber }
      );

      setTrackingData(res.data.data);
    } catch (err) {
      setError('Unable to fetch tracking details');
    } finally {
      setLoading(false);
    }
  };

  const Header = ({ sticky }) => (
    <nav className={`bg-white w-full shadow ${sticky ? 'fixed top-0 z-50' : 'relative'}`}>
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-2">
        <div className="flex items-center gap-3">
          <CiMenuFries className="text-3xl" />
          <div className="hidden md:block">
            <h5 className="text-sm font-bold underline">
              {getAddresses?.pincode || 'Enter your pincode'}
            </h5>
            <p className="text-xs line-clamp-1">
              {getAddresses?.address || 'Delivery address'}
            </p>
          </div>
        </div>

        <Link href="/">
          <img
            src="https://www.dechx.in/cdn/shop/files/5.png?v=1740138541&width=270"
            className="h-10"
          />
        </Link>

        <div className="flex items-center gap-3">
          <CiUser className="text-2xl" />
          <Link href="/Check-Out/checkout" className="relative">
            <BsBagHeart className="text-2xl" />
            {Cart?.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-1 rounded-full">
                {Cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      {showSticky && <Header sticky />}
      <div className="h-[70px]" />

      <main className="max-w-4xl mx-auto p-4">

        {/* PAYMENT SUCCESS */}
        <section className="bg-white p-6 rounded shadow text-center mb-6">
          <h2 className="text-2xl font-bold text-green-600">Payment Successful</h2>
          <p>Your order has been placed successfully</p>
        </section>

        {/* ORDER SUMMARY */}
        <section className="bg-white p-6 rounded shadow mb-6">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p><b>Order ID:</b> #ORD123456</p>
            <p><b>Date:</b> {new Date().toLocaleDateString()}</p>
            <p><b>Payment:</b> Online</p>
            <p className="text-green-600 font-bold">Confirmed</p>
          </div>
        </section>

        {/* TRACK ORDER BOX */}
        <section className="bg-white p-6 rounded shadow mb-6">
          <h3 className="text-lg font-semibold mb-4">Track Your Order</h3>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter Tracking Number"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="border w-full px-4 py-2 rounded"
            />
            <button
              onClick={handleTrackOrder}
              className="bg-black text-white px-6 rounded"
            >
              {loading ? 'Tracking...' : 'Track'}
            </button>
          </div>

          {error && <p className="text-red-500 mt-3">{error}</p>}

          {trackingData && (
            <div className="mt-4 bg-gray-100 p-4 rounded text-sm">
              <p><b>Status:</b> {trackingData?.output?.completeTrackResults?.[0]?.trackResults?.[0]?.latestStatusDetail?.statusByLocale}</p>
              <p><b>Location:</b> {trackingData?.output?.completeTrackResults?.[0]?.trackResults?.[0]?.latestStatusDetail?.scanLocation?.city}</p>
            </div>
          )}
        </section>

        {/* TOTAL */}
        <section className="bg-white p-6 rounded shadow flex justify-between mb-6">
          <b>Total Amount</b>
          <b>
            ₹{Cart?.reduce((acc, i) => acc + i.price * i.qty, 0)}
          </b>
        </section>

        {/* ACTIONS */}
        <div className="flex gap-4 justify-center">
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded">
            Continue Shopping
          </Link>
        </div>

      </main>
    </div>
  )
}
