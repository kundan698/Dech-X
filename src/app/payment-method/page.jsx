
"use client";
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { SnitchContext } from "../ContextApi/Context";
import { useRazorpay } from "react-razorpay";
import { IoMdArrowBack } from "react-icons/io";

export default function OnePageCheckout() {
  const { Cart, getLoginToken, getAddresses } = useContext(SnitchContext);
  const router = useRouter();
  const { Razorpay } = useRazorpay();

  const [user, setUser] = useState([]);
  const [paymentType, setPaymentType] = useState(2);
  const [amount, setAmount] = useState(0);
  const [step, setStep] = useState(1);
  let shippingCharcge = 10
  let PlatformCharge = 3

  useEffect(() => {
    const total = Cart.reduce((sum, item) => sum + item.Price * item.QTY, 0) + 26;
    setAmount(total+shippingCharcge+PlatformCharge);
  }, [Cart]);

  useEffect(() => {
    axios
      .get("http://localhost:4444/websites/user-authentication/find-user")
       .then((Ress)=>{
          return Ress.data
       })
       .then((finalRess)=>{
          if(finalRess.status==1){
              setUser(finalRess.data)
              console.log('user data', user)
          }
       })
  }, [user]);

  const placeOrder = async () => {
    const payload = {
      Cart,
      getAddresses,
      getLoginToken,
      getAmount: amount,
      getPaymentType: paymentType,
      user
    };

    try {
      const res = await axios.post(
        "http://localhost:4444/websites/placed-order/payment-method",
        payload
      );

      if (res.data.payment_type === 1) {
        Swal.fire({
          icon: "success",
          title: "Order Placed Successfully",
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          router.push("/track-order");
        }, 2000);
      }

      if (res.data.payment_type === 2) {
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY || "rzp_test_RyH7DPR7OJhq1S",
          amount: res.data.order.amount,
          currency: "INR",
          name: "Checkout",
          order_id: res.data.order.id,
          prefill: {
            name: user?.USERNAME || "",
            email: user?.EMAIL || "",
            contact: user?.PHONE || "",
          },
          handler: () => {
            Swal.fire({
              icon: "success",
              title: "Payment Successful",
              timer: 2000,
              showConfirmButton: false,
            });

            setTimeout(() => {
              router.push("/track-order");
            }, 2000);
          },
        };

        const razor = new window.Razorpay(options);
        razor.open();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Order Failed",
        text: "Please try again",
      });
    }
  };

  let [Loading,setLoading] = useState(true)
  useEffect(()=>{
     if(Loading==true){
        setInterval(()=>{
          setLoading(false)
        },3000)
     }
  },[Loading])

 if(Loading){
   return(
    <>
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.7)] backdrop-blur-sm">

<div className="relative h-[80px] w-[80px]">

<span className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#4285F4] animate-spin"></span>

<span
className="absolute inset-0 rounded-full border-[3px] border-transparent border-r-[#EA4335] animate-spin"
style={{
animationDuration: "1.1s"
}}
></span>

<span
className="absolute inset-0 rounded-full border-[3px] border-transparent border-b-[#FBBC05] animate-spin"
style={{
animationDuration: "1.2s"
}}
></span>

<span
className="absolute inset-0 rounded-full border-[3px] border-transparent border-l-[#1ba640] animate-spin"
style={{
animationDuration: "0.5s"
}}
></span>

</div>

</div>
   
   </>
   )
 }


  const steps = ["Address", "Summary", "Payment"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-6">
      <div className='flex gap-6  items-center'>
           <button onClick={()=>router.push('/Check-Out/place-order')} className='text-xl font-bold text-center mt-[5%] cursor-pointer mb-[2%]'><IoMdArrowBack title='back'/>
           </button>
           <h1 className='text-[18px] font-bold mt-[5%] mb-[2%]'>Payment Method</h1>
           
           </div>
      <div className="max-w-6xl mx-auto">
        

        {/* Stepper */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {steps.map((label, index) => {
            const current = index + 1;
            const active = step === current;
            const done = step > current;

            return (
              <div
                key={label}
                className={`rounded-2xl p-4 text-center transition-all duration-500
                ${
                  active
                    ? "bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-xl scale-[1.02]"
                    : done
                    ? "bg-green-100 text-green-700"
                    : "bg-white text-gray-500 border"
                }`}
              >
                <div className="flex justify-center items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold
                    ${
                      active
                        ? "bg-white text-green-600"
                        : done
                        ? "bg-green-600 text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    {current}
                  </span>
                  <span className="font-semibold">{label}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-[65%_35%] gap-8">
          {/* Left Section */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            {step === 1 && (
              <>
                <h2 className="text-xl font-bold mb-4">Delivery Address</h2>

                {getAddresses ? (
                  <div className="border rounded-2xl p-4">
                    <p className="font-medium">{getAddresses.address}</p>
                    <p className="text-sm text-gray-500">
                      Pincode: {getAddresses.pincode}
                    </p>
                  </div>
                ) : (
                  <p>No address found</p>
                )}

                <button
                  onClick={() => setStep(2)}
                  className="w-full mt-6 py-4 cursor-pointer rounded-2xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                >
                  Continue
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                {Cart.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between py-3 border-b"
                  >
                    <span>{item.ProductName}</span>
                    <span>₹{item.Price * item.QTY}</span>
                  </div>
                ))}

                <button
                  onClick={() => setStep(3)}
                  className="w-full mt-6 py-4 cursor-pointer rounded-2xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                >
                  Continue to Payment
                </button>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-xl font-bold mb-6">Select Payment Method</h2>

                <div className="space-y-4">
                  <div
                    onClick={() => setPaymentType(2)}
                    className={`p-5 rounded-2xl border cursor-pointer transition
                    ${
                      paymentType === 2
                        ? "border-green-600 bg-green-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between">
                      <div>
                        <h4 className="font-semibold">Online Payment</h4>
                        <p className="text-sm text-gray-500">
                          UPI / Card / Net Banking
                        </p>
                      </div>
                      <input type="radio" checked={paymentType === 2} readOnly />
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentType(1)}
                    className={`p-5 rounded-2xl border cursor-pointer transition
                    ${
                      paymentType === 1
                        ? "border-green-600 bg-green-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between">
                      <div>
                        <h4 className="font-semibold">Cash on Delivery</h4>
                        <p className="text-sm text-gray-500">
                          Pay after delivery
                        </p>
                      </div>
                      <input type="radio" checked={paymentType === 1} readOnly />
                    </div>
                  </div>
                </div>

                <button
                  onClick={placeOrder}
                  className="w-full mt-6 py-4 cursor-pointer  bg-gradient-to-r from-[#01a146] to-[#025413] text-white font-semibold shadow-lg hover:scale-[1.01] transition"
                >
                  Place Order
                </button>
              </>
            )}
          </div>

          {/* Right Section */}
          <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">
            <div className="flex gap-5  items-center">
            <h3 className="text-lg font-bold mb-4 font-bold text-[#037014]">Price Details</h3>
            <h5 className="mb-4 font-bold">Product {Cart.length>=1? Cart.length : ''}</h5>
            </div>

            <div className="flex justify-between py-2">
              <span>Items Total</span>
              <span>₹{amount - 26}</span>
            </div>

            <div className="flex justify-between py-2">
              <span>Convenience Fee</span>
              <span>₹26</span>
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{amount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


