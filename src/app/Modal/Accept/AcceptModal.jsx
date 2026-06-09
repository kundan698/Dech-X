'use client'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'
import { RxCross1 } from "react-icons/rx";

export default function AcceptModal({getAccept,setAccept}) {

    let Router = useRouter()

    useEffect(()=>{
         if(getAccept==false){
             Router.push('/payment-method')
         }
    },[getAccept])
       
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] w-full h-full fixed z-[999]' onClick={()=>setAccept(!getAccept)}>

        </div>
        <div className='bg-white   fixed  w-[500px] left-[35%] rounded top-[5%] z-[9999]'>
                <p className=''onClick={()=>setAccept(!getAccept)}><RxCross1  className='absolute right-[-40px] text-[#e8ffe9] cursor-pointer top-[15px]  text-[25px]  z-[99999]'/></p>
                
              <div>
                <div className='flex gap-3 items-center p-4'>
                     <img src="https://rukminim2.flixcart.com/www/200/200/promos/10/08/2020/8ed1a6e7-6892-41e9-b208-75f043e1c258.png?q=90" alt=""  className='h-[50px] w-[50px]'/>
                     <p>Rest assured with open box delivery</p>

                </div>
                 <div className='flex gap-3 items-center p-4'>
                     <img src="https://rukminim2.flixcart.com/www/200/200/promos/10/08/2020/a61c2349-1af9-4e59-9fa3-81c469617481.png?q=90" alt=""  className='h-[50px] w-[50px]'/>
                     <p className='text-[14px]'>Ask the Agent to open the package in front of you, check for Damages, Parts Missing or Wrong Item</p>

                </div>

                <div className='flex gap-3 items-center p-4'>
                     <img src="https://rukminim2.flixcart.com/www/200/200/promos/10/08/2020/a61c2349-1af9-4e59-9fa3-81c469617481.png?q=90" alt="" className='h-[50px] w-[50px]'/>
                     <p className='text-[14px]'>Ask the Agent to open the package in front of you, check for Damages, Parts Missing or Wrong Item</p>

                </div>
                <div className='flex gap-3 items-center p-4'>
                     <img src="https://rukminim2.flixcart.com/www/200/200/promos/10/08/2020/a61c2349-1af9-4e59-9fa3-81c469617481.png?q=90" alt=""  className='h-[50px] w-[50px]'/>
                     <p className='text-[14px]'>Ask the Agent to open the package in front of you, check for Damages, Parts Missing or Wrong Item</p>

                </div>
                 <div  className='border-b-1 border-solid border-[#ccc]'>
                    <p className='text-[12px] text-[#7e7d7d] p-2'>Orders placed with '1 Day Delivery' option, will not have open-box delivery. 'Working condition' of the product will not be verified during delivery.</p>

                  
                 </div>
                  
                  {/* <button type='button' onClick={()=>setAccept(!getAccept)} className='bg-[#0a9013] accept text-center uppercase p-3 text-[14px] mt-2 w-[350px]      rounded table mx-auto font-semibold cursor-pointer hover:bg-transparent hover:border-1 border-solid border-[#1c9416] mb-3 hover: text-[#1c9416] duration-75'>accept & continue</button> */}

                 
                  <button
  type="button"
  onClick={() => {
    setAccept(true)
    Router.push('/payment-method')
  }}
  className="group relative overflow-hidden px-8 py-3 mt-4
  bg-gradient-to-r from-[#27660c] via-[#2f7a10] to-[#27660c]
  bg-[length:200%_200%]
  mb-4 table mx-auto text-white cursor-pointer
  active:scale-95 hover:scale-[1.02]
  transition-all duration-500
   w-[400px] shadow-lg hover:shadow-2xl"
>
  {/* moving shine */}
  <span
    className="absolute inset-0 -translate-x-full
    bg-gradient-to-r from-transparent via-white/20 to-transparent
    skew-x-12 transition-transform duration-1000
    group-hover:translate-x-full"
  />

  <p className="relative h-[24px] overflow-hidden">
    <span className="block uppercase transition-transform duration-500 group-hover:-translate-y-full">
      Accept & Continue
    </span>

    <span className="absolute top-full left-1/2 -translate-x-1/2 uppercase
    transition-transform duration-500 group-hover:translate-y-[-100%]">
      Payment Method
    </span>
  </p>
</button>
                  
              </div>
        </div>
    </div>
  )
}
