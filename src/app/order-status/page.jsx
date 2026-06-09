"use client";
import React from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";


const orderSteps = [
  { label: "Order Placed", date: "12 Jan 2026", done: true },
  { label: "Shipped", date: "13 Jan 2026", done: true },
  { label: "Out for Delivery", date: "14 Jan 2026", done: false },
  { label: "Delivered", date: "Expected 15 Jan 2026", done: false },
  
];

export default function OrderStatusPage() {
  return (
    <div className="min-h-screen bg-[#f4f7f6] py-10 px-4 mt-[5%]">
      <div className="max-w-[900px] mx-auto bg-white rounded-xl shadow-lg p-6 z-[99999]">
             
        {/* HEADER */}

         <div className="fixed  w-full top-0 left-0 z-[99999999] bg-white border-b-1 border-solid border-gray-200">
             <div className="flex justify-between items-center px-4 py-3 max-w-[1200px] mx-auto">
                 <div>
                    <img src="https://www.dechx.in/cdn/shop/files/5.png?v=1740138541&width=270" alt=""  className=""/>

                 </div>

                  <div>
                    <h1 className="text-3xl font-bold ">Order Status</h1>
                  </div>
             </div>
         </div>

        {/* Closed */}
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h2 className="text-xl font-bold">Order Status</h2>
            <p className="text-sm text-gray-500">
              Order ID: <span className="font-semibold">SNITCH123456</span>
            </p>
          </div>
          <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
            In Progress
          </span>
        </div>

        {/* PRODUCT INFO */}
        <div className="flex gap-5 mt-6 items-center">
          <img
            src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/c0ca3072f2c98567a9a3367be5a26dd6.jpg?v=1728632350&quality=80"
            className="w-[120px] h-[120px] rounded-lg object-cover border"
          />

          <div className="flex-1">
            <h3 className="font-semibold text-lg">
              Slim Fit Green Cotton Shirt
            </h3>
            <p className="text-sm text-gray-500">
              Size: L | Qty: 1
            </p>
            <p className="font-bold mt-2">₹1,499</p>
          </div>
        </div>

        {/* TRACKING */}
        <div className="mt-10">
          <h4 className="font-bold mb-2">Tracking Details</h4>

          <div className="relative">
            {orderSteps.map((step, index) => (
              <div key={index} className="flex gap-4">
                {/* DOT */}
                <div className="flex flex-col items-center">
                  <div>

                    {step.done ? <IoIosCheckmarkCircle className="text-[#72ae23] text-[30px]" /> : <IoIosCheckmarkCircle className="text-gray-300 text-[30px]" /> }
 
                       
                    
                      
                  

                  </div>

                  {index !== orderSteps.length - 1 && (
                    <div
                      className={`w-[2px] h-15 rounded-full ${
                        step.done ? "bg-[#72ae23]" : "bg-gray-300"
                      }`}

                      
                    ></div>
                  )}
                </div>

                {/* TEXT */}
                <div>
                  <p
                    className={`font-semibold ${
                      step.done ? "text-black" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-500">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DELIVERY ADDRESS */}
        <div className="mt-8 bg-[#f8f8f8] p-4 rounded-lg">
          <h5 className="font-bold mb-2">Delivery Address</h5>
          <p className="text-sm text-gray-600">
            Kundan Kumar Patel <br />
            Daejoo Automotive Pvt Ltd <br />
            Guindy, Chennai, Tamil Nadu <br />
            600032
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-4 mt-8">
          <button className="flex-1 border border-[#72ae23] py-2 rounded-md hover:bg-[#72ae23] hover:text-white transition">
            Need Help
          </button>

          <button className="flex-1 bg-[#72ae23] cursor-pointer shadow-lg text-white py-2 rounded-md hover:bg-[#4eb632] hover:cursor-pointer transition">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
