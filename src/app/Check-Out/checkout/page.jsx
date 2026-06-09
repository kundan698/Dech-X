'use client'
import React, { useContext, useEffect, useState } from 'react'
import CartData, { faqsCoupons } from '../CartData'
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { CouponsData } from '@/app/CouponsFaq';
import { SnitchContext } from '@/app/ContextApi/Context';
import User from '@/app/Modal/UserModal/User';
import confetti from 'canvas-confetti';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LocationModal from '@/app/Modal/Location/LocationModal';


export default function page() {
   let Router = useRouter()
    
   const CouponsData = [
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
   ]
   const [getOpen,setOpen] = useState(false)
   const [getFormError,setFormError] = useState({})
   const initialState = {coupons :''}
   const [getCoupons,setCoupons] = useState(initialState)
   const ChangeCoupons = (event)=>{
        const {name,value} = event.target
         if(name==='coupons'){
           const onlyNumbers = value.replace(/[^0-9]/g, "");
           if(onlyNumbers.length>10){
             /*  onlyNumbers = onlyNumbers.slice(0,10) */
           }
          setCoupons({...getCoupons, coupons:onlyNumbers})
          return

         }
        
       
        setCoupons({...getCoupons,[name] : value})
   }
   let ApplyCoupons = (event)=>{
      event.preventDefault()
      setFormError(validate(getCoupons))

   }

   useEffect(()=>{
      if(Object.keys(getFormError).length==0){
         console.log(getFormError)
      }
   },[getFormError])

   let validate = (values)=>{
      let error = {}
      if(!values.coupons){
         error.coupons = 'Invalid coupon. Applicable only on Select Styles'
      }
      return error
   }

    const {getAddresses,setAddresses, Cart,setCart, getLoginToken,setLoginToken} = useContext(SnitchContext)

    let [getAmount,setAmount] = useState(0)
    let platformCharge = 3
    let [getPrice,setPrice] = useState(0)
     let shippingCharcge = 10
      useEffect(()=>{
          let Total=0
          Cart.filter((qty)=>{
             Total+=((qty.Price)*(qty.QTY))
            /*  setPrice(qty.Price) */
          })
          
          setAmount(Total)
      },[Cart])

      let [getOpens, setOpens] = useState(false)

      let PaymentMethod = [
         {id:'tab1',name:'Cash on Delivery'},
         {id:'tab2',name:'Rozar Pay'},
      ]

      let [getSelectedTab,setSelectedTab] = useState('tab1')


     /*  let PaymentData = {
         tab1:(<>
         Cash on Delivery

           <div className='bg-[#f9f9f9] p-4 '>

            <div className="flex h-[700px] w-full">
            <div className="w-full hidden md:inline-block">
                <img className="h-full" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/leftSideImage.png" alt="leftSideImage" />
            </div>
        
            <div className="w-full flex flex-col items-center justify-center">
        
                <form className="md:w-96 w-80 flex flex-col items-center justify-center">
                    <h2 className="text-4xl text-gray-900 font-medium">Sign in</h2>
                    <p className="text-sm text-gray-500/90 mt-3">Welcome back! Please sign in to continue</p>
        
                    <button type="button" className="w-full mt-8 bg-gray-500/10 flex items-center justify-center h-12 rounded-full">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg" alt="googleLogo" />
                    </button>
        
                    <div className="flex items-center gap-4 w-full my-5">
                        <div className="w-full h-px bg-gray-300/90"></div>
                        <p className="w-full text-nowrap text-sm text-gray-500/90">or sign in with email</p>
                        <div className="w-full h-px bg-gray-300/90"></div>
                    </div>
        
                    <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input type="email" placeholder="Email id" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                    </div>
        
                    <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        <input type="password" placeholder="Password" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />
                    </div>
        
                    <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
                        <div className="flex items-center gap-2">
                            <input className="h-5" type="checkbox" id="checkbox" />
                            <label className="text-sm" htmlFor="checkbox">Remember me</label>
                        </div>
                        <a className="text-sm underline" href="#">Forgot password?</a>
                    </div>
        
                    <button type="submit" className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity">
                        Login
                    </button>
                    <p className="text-gray-500/90 text-sm mt-4">Don’t have an account? <a className="text-indigo-400 hover:underline" href="#">Sign up</a></p>
                </form>
            </div>
        </div>
               
           </div>
         </>),
         tab2:(<>
            Rozar Pay

            <div>
               <h4 className='mt-4 font-bold'>How to Pay using Rozar Pay?</h4>
               <p className='mt-2 text-[14px]'>1. Select the Rozar Pay option at checkout.</p>
               <p className='mt-2 text-[14px]'>2. You will be redirected to the Rozar Pay payment gateway.</p>
               <p className='mt-2 text-[14px]'>3. Enter your payment details and complete the transaction.</p>
               <p className='mt-2 text-[14px]'>4. Once the payment is successful, you will receive a confirmation email.</p>
               <p className='mt-2 text-[14px]'>5. Enjoy your purchase!</p>
           </div>
         
         </>)
      }
 */

      let [PaymentSuccess,setPaymentSuccess] = useState(false)
      let [getLocation,setLocation] = useState(false)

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
         
<div className="relative h-[80px] w-[80px]">
  
<div className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(255,253,253,0.98)]'>
  
  <div className='h-[70px] w-[70px] rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin'></div>

</div>

</div>

     
          
          </>
         )
      }
      
    


  return (
    <>
            {getLocation && (
        <LocationModal
          getLocation={getLocation}
          setLocation={setLocation}
        />
      )}
           {!PaymentSuccess ? '' : 
           
           
            <div className='bg-[rgba(0,0,0,0.5)] h-full w-full fixed z-[99]'  >
            <div className='bg-[#fafaf7] p-4 text-center fixed top-[50px]   z-[999]  w-[600px] left-[50%] translate-x-[-50%] rounded-lg shadow-lg  '>
               <p onClick={()=>setPaymentSuccess(!PaymentSuccess)} className='absolute right-0 '>Remove</p>
                
               <div>
                   <h4 className='text-[20px] font-bold'>Select Your Payment</h4>
                     <div className='grid grid-cols-2 text-white items-center justify-center gap-10 mt-4'>
                       
                           {PaymentMethod.map((items, index) => {
  const active = getSelectedTab === items.id;

  return (
    <div
      key={items.id}
      onClick={() => setSelectedTab(items.id)}
      className={`
        relative overflow-hidden
        p-4 flex gap-4 items-center justify-center cursor-pointer rounded-full
        border transition-all duration-500 ease-in-out
        ${active 
          ? 'border-black scale-[1.02]' 
          : 'text-[#1d1c1c] hover:border-black hover:scale-[1.02]'
        }
      `}
    >
      {/* Animated background layer */}
      <span
        className={`
          absolute inset-0 -z-10
          transition-all duration-500 ease-in-out
          ${active 
            ? 'bg-[#159304] translate-x-0 opacity-100 shadow-lg-inner text-[#fff] ' 
            : 'bg-transparent -translate-x-full opacity-0 text-[#141414]'
          }
        `}
      />

      <input
        type="radio"
        name="payment"
        checked={active}
        readOnly
        className="w-4 h-4"
      />

      <label
        htmlFor={items.id}
        className="text-[16px] select-none"
      >
        {items.name}
      </label>
    </div>
  );
})}

                       
                     </div>
               </div>

                {PaymentData[getSelectedTab]}

            </div>
          </div>
           
           }
         
         
         
             {Cart.length>=1 ? 


                <>


                 <div className='grid grid-cols-[50%_auto] border-1 p-4 border-solid border-[#ccc] rounded mb-5  gap-6 max-w-[1100px] mx-auto mt-[10%] bg-[#ffffff]'>
           <div className=''>
             <CartData/>
           </div>

              

           <div className='bg-white p-4'>
                <div className='border-1  border-solid rounded mb-3 p-3 flex justify-between items-center border-[#0f6407]'>

                   <div className='flex gap-2 items-center '>
                       <div>
                        <TbTruckDelivery className='text-[#107f1f] text-[30px]'/>
                       </div>
                        {getAddresses ? 


                         <>
                          <p className='text-[12px]'>{getAddresses.address} {getAddresses.pincode }</p>

                         </>
                        
                        :


                       <div className='block'>
                          <h4>Delivering to <span className='font-bold'>843103</span></h4>
                          <h4>Dahila, Muzaffarpur,Bihar</h4>
                        </div>


                        }
                        

                       

                   </div>
                   <div>
  <button
    onClick={() => setLocation(true)}
    type="button"
    className="relative overflow-hidden text-[12px]  cursor-pointer rounded-full  font-semibold text-sm  border-1  border-solid border-[#0abb0c] p-2 animate-pulse"
  >
    <span className="relative z-10 text-[#0c0c0c] ">Change Address</span>

    <span className="absolute inset-0  translate-x-[-100%] animate-[shine_2.5s_linear_infinite]" />
  </button>
</div>
                </div>


                <div className='border-1  border-solid rounded border-[#1f7d07] mb-3'>
                   <div className='  p-3 flex justify-between items-center '>


                    

                   <div className='flex gap-2 items-center'>
                       <div>
                         <img src="https://static.vecteezy.com/system/resources/thumbnails/046/915/927/small/3d-check-icon-checklist-tick-done-mark-vector.jpg" alt="" className='h-[50px] w-[50px]'/>
                       </div>
                        <div className='block'>
                          <h4>Save <span className='font-bold'>₹200</span> with <span  className='font-bold'>NEW10</span></h4>
                          <button type='button' onClick={()=>setOpen(!getOpen)} className='uppercase cursor-pointer  text-[14px] text-[#1f7d07]'>{getOpen ? "Close Coupons and Gift Cards ▲" : "View Coupons and Gift Cards ▼"}</button>
                          
                          <div className=''>
                             
                            

                          </div>

                        </div>

                       

                   </div>
                        <div>
                           
                           <button className='text-[14px] font-bold uppercase'>apply</button>

                        </div>

                       

                </div>
                 <div className={` overflow-hidden  transition-all duration-700 ease-in-out ${getOpen ? "max-h-[1000px]" : "max-h-0"} space-y-4`}> 
         

                            <div className="p-4 ">
                               <form onSubmit={ApplyCoupons} className="flex items-center border gap-2 bg-white border-gray-500/30 h-12 max-w-md w-full  overflow-hidden">
                               <input name='coupons' onChange={ChangeCoupons} value={getCoupons.coupons} autoFocus type="text" placeholder="ENTER COUPONS CODE" className="w-full h-full pl-6 outline-none text-sm bg-transparent placeholder-gray-500" />
                              <button type="submit" className={`px-2 py-2  text-black   transition-all duration-300  ${getCoupons.coupons.trim() !== "" ? "font-bold" : "font-normal  "}`}>Apply</button>
       
         
                                 </form>
                           
                           <p className='text-[#e47e63] text-[12px] font-bold uppercase'>{getFormError.coupons}</p>
                            </div>

                            <h4 className='p-4 text-center font-bold uppercase text-[20px]'>Available for you</h4>

                             {CouponsData.map((items,index)=>{
                               return(
                                 
                                   <div key={index} className='border-1 border-solid border-[#ccc] m-2 p-2'>

                               <div className='flex justify-between p-2'>
                                   <div>
                                     <h5 className='uppercase text-[18px] font-bold'>new15</h5>
                                    <p className='uppercase text-[18px] mb-3'>You <span className='text-[#e47e63] text-[14px]'>save₹700</span></p>
                                     <p className='text-[12px]'>Get 15% off upto ₹750 on purchases above ₹4000 </p>

                                   </div>
                                  
                                   <div>
                                     <button className='uppercase text-[18px] font-bold'>apply</button>
                                   </div>
                               </div>

                            </div>
                               
                               )
                             })}

                           

                        </div>
                         <button type='button' onClick={()=>setOpen(!getOpen)} className='uppercase cursor-pointer mx-2 p-2  text-[14px] text-[#e47e63]'>{getOpen ? "Show less" : ""}</button>
                </div>
                 
                    
                       <>
                        <div className='border-1 p-4 border-solid rounded border-[#1f7d07]'>
                     <div>
                        <h5 className=' uppercase font-bold text-center mb-4'>price details</h5>

                         <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Platform Charge</p>
                             <p>₹{platformCharge}</p>
                         </div>
                         <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Shipping Charge</p>
                             <p>₹{shippingCharcge}</p>
                         </div>
                           {Cart.map((items,index)=>{
                              return(
                                
                                 <div  className='flex p-1 text-[14px] justify-between   items-center' key={index}>
                                     <p>{items.ProductName}</p>
                                     <p>{items.QTY}x{items.Price} = ₹{(items.Price)*(items.QTY)}</p>

                                    
                                 </div>
                                 
                               
                              )
                           })}
                         
                         {/* <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Coupon Discount</p>
                             <p>₹0</p>
                         </div> */}
                         {/* <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Grand Total</p>
                             <p>₹3997</p>
                         </div> */}
                     </div>
                     <p className='border-t-1 text-end p-2 font-semibold'> <span className='text-[#18640e]'>Sub Total</span> ₹ {getAmount}</p>

                </div>
                       </>
                    
                 
                


                 

                   <div onClick={()=>Router.push(`/Check-Out/place-order`)} className="button cursor-pointer  sub bg-[#18640e] mt-2 p-0.5  transition duration-300  ">
                  <button type='button' className="px-8 cursor-pointer text-[20px] table uppercase  mx-auto py-2.5 text-center text-white rounded-full font-bold ">
                   pay Total ₹ {getAmount+shippingCharcge+platformCharge}
                </button>
            </div>
                 
                 
                 
                 
                 

               
           </div>
          
        </div> 
                
                
                
                </>


             
              :


              <>
              
               <div>
                <h1 className='text-[20px] text-center font-bold mt-[10%]'>Your Cart is Empty 🛒</h1>
                <p className='text-center mt-2 text-[14px]'>Looks like you haven't added anything yet</p>
                <div className='flex justify-center items-center mt-4'>
                    <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="" className='h-[150px] w-[150px] opacity-80 animate-bounce'/>
                </div>
                <div className='flex justify-center items-center mt-4'>
                    <Link href={'/'} className='text-[14px] text-[#09850b] text-center block underline cursor-pointer'>Continue Shopping</Link>
                </div>
               </div>
              
              </>
             }
         
        
    </>
  )
}


