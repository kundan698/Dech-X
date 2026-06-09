'use client'
import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Link from 'next/link'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

export const AboutData = [
       {data:'Snitch Gift Cards are valid for 12 months from the date of purchase and cannot be extended.'},
       {data:'Gift cards once purchased are sent to the receiver within 24 hours via Whatsapp/email/SMS. Gift Cards can be redeemed online on Snitch app or web (www.snitch.com)'},
       {data:'You can use your Wallet balance partially and combine it with other payment methods such as UPI, cards, or COD. Multiple Gift Cards can be redeemed into a single Snitch Wallet.'},
       {data:'Gift Cards cannot be recharged, topped up, or reused once the balance is exhausted.'},
       {data:'Purchases made using Wallet balance are refundable, with the refunded amount credited back to the Wallet.'},
       {data:'Gift Cards once purchased cannot be cancelled, refunded, or exchanged for cash.'},
       {data:'Snitch is not responsible for lost or stolen cards or incorrect email/phone numbers entered of the recipients. They will not be replaced or refunded unless they are unused.'},
       {data:'Any misuse or suspicious redemption activity may result in the suspension or cancellation of the Gift Card or Wallet.'},
     ]   


         
export default function page() {

    const [getHeader,setHeader] = useState(false)

    useEffect(()=>{
         if(getHeader=='/gift-cards' ? <Header className='scale-0'/> :''){

            setHeader(<Header/>)

         }
    },[getHeader])
  return (
    <div className='p-4 mt-[5%] text-black'>
       
        <div className='max-w-[500px] mx-auto'>
           <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/Gift_card_banner.gif?v=1747917070&quality=80" alt="" className='w-[100%] h-[100%]'/>

             <button className='text-center uppercase p-2 border-1 border-solid border-[#000] table mx-auto w-[250px]'>buy now</button>
           </div>


           <div>
            {GiftData.map((items,index)=>{
                 return(
                       
                     <div className='flex border-b-1 p-4  border-solid border-[#ccc] justify-between items-center'>
                      <Link href={`/gift-cards/${items.slug}`}>
                      <p className='text-[12px]'>{items.dataname}</p>
                    </Link>
                       <MdOutlineKeyboardArrowRight  className='text-[20px]'/>
                     </div>

                    
                 )
             })}
           </div>

          
        </div>
    </div>
  )
}

export const GiftData =  [

  

      {dataname:'past-purchage',slug:'past-purchage', gift:(
         <>
           
            
            <div>
               <div className='max-w-[1000px] mx-auto'>

                 <div>
                  <h6>welcome to past-purchage</h6>
                 </div>

               </div>
            </div>
         </>)},
         {dataname:'Redeem a gift cards',slug:'Redeem-a-gift-cards', gift:(
          <>
            <div className='max-w-[500px] mx-auto'>

                 <div className='p-5'>
                   <h3 className='font-bold text-center uppercase mb-3'>Apply Gift Card</h3>
                   <p className='text-center text-[12px]'>Gift Card Value will be added to your wallet</p>

                   <form action="" className='mt-4'>
                     <div className="flex items-center mb-2 text-sm bg-white h-12 border pl-2  border-gray-500/30 w-full max-w-md">
            <input  name='giftnumber'  className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Enter 16 digit gift cards number" />
            
        </div>
             <div className="flex items-center mb-5 text-sm bg-white h-12 border pl-2  border-gray-500/30 w-full max-w-md">
            <input name='pin' className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Enter 4 digit gift cards pin" />
            
        </div>
             <div className="button-bg  p-0.5 hover:scale-105 transition duration-300 active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white rounded-full font-medium ">
                   Redeem
                </button>
            </div>
                   </form>
                 
                 </div>

               </div>
          </>
         )},
         {dataname:'about gift cards',slug:'about-gift-cards',gift:(
          <>
           <div className='max-w-[1000px] mx-auto'>
              <h5 className='uppercase text-center font-bold '>About Gift Card</h5>
              <div>
                 {AboutData.map((items,index)=>{
                    return(
                      <>
                       <p className='text-[14px] text-black'>{index+1}. {items.data}</p>
                      </>
                    )
                 })}
              </div>
           </div>
          </>
         )},
         {dataname:'FAQs',slug:'FAQs', gift:(
          <>
            <div>
              welcome to FAQs
           </div>
          </>
         )},
           ]



        
