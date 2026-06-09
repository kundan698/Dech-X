'use client'
import React, { useEffect, useState } from 'react'
import { TfiSearch } from "react-icons/tfi";
import { IoIosSend } from "react-icons/io";
import { MdCall } from "react-icons/md";
import { LiveShopData } from './StoresLiveData';



export default function StoresModal({ setShop, getShop }) {

   const placeholders = ["Search by address city or pincode", "Search by nearest location address", "Please Enter your correct location", "Enter youe landmark current location"];
    const [index, setIndex] = useState(0);
  
    useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % placeholders.length);
      }, 2000); // text changes every 2 seconds
      return () => clearInterval(interval);
    }, []) ;
  return (
    <div>
      <div className='bg-[rgba(0,0,0,0.25)] fixed h-[600px] top-0 w-full z-[99]' onClick={() => setShop(!getShop)}>

      </div>
      <div className='bg-[white] h-[500px] overflow-y-scroll p-4 left-[30%] top-[16.5%] fixed bottom-0 w-[600px] z-[999]'>
        <h4 className='text-center mb-3'> <span className='text-[#e37756] font-bold'>9 Stores</span> <span>found near pincode <span className='underline'>843103</span></span></h4>
        <div className='border-1 border-solid border-[#e8e6e6]  shadow-lg rounded-[8px] p-2'>


          <form action="" className=''>
            <div className="flex items-center justify-center  pl-3 gap-2 bg-white border-1 border-solid border-[#131212] h-[46px]  overflow-hidden w-[535px]">
              <TfiSearch className='text-[30px] text-[#030303]' />

              <input  type="text" placeholder={`${placeholders[index]}`} className="w-[900px]  h-full outline-none text-[#0b0b0b] b placeholder-[#0e0d0d] text-sm" />
              
            </div>
          </form>

          <div>
            <div className='flex gap-3 p-4'>

               <div>
                <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80" alt="" className='h-[150px] w-[100px]'/>
               </div>

               <div>
                  <h5>Blue bagy jeans</h5>
                  <h5 className='font-bold'>Rs.566.00</h5>
               </div>

            </div>
            <div className='flex gap-2 mx-4'>
              <label className="flex gap-3 items-center cursor-pointer">
                <input type="checkbox" className="hidden peer" />
                <span className="w-4 h-4 border border-slate-300   flex items-center justify-center peer-checked:border-[#080808]  peer-checked:bg-[#131212]">
                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="m10.092.952-.005-.006-.006-.005A.45.45 0 0 0 9.43.939L4.162 6.23 1.585 3.636a.45.45 0 0 0-.652 0 .47.47 0 0 0 0 .657l.002.002L3.58 6.958a.8.8 0 0 0 .567.242.78.78 0 0 0 .567-.242l5.333-5.356a.474.474 0 0 0 .044-.65Zm-5.86 5.349V6.3Z" fill="#F5F7FF" stroke="#F5F7FF" strokeWidth=".4"/>
                    </svg>
                </span>
                
            </label>
               <h1 className='text-[14px]'>Show stores where sizes are available</h1>
            </div>
          </div>

        </div>


          {LiveShopData.map((items,index)=>{
             return(
                <div>
           
          <div className='border-1 border-solid border-[#ccc] mt-4 p-4 rounded'>

          
           <div>
             <div className='flex justify-between items-center p-4'>

              <div className='flex gap-4 items-center '>

                <div>
                  <h4>{items.city}</h4>
                </div>

                 <div className='flex items-center gap-1'>
                     <span class="inline-block w-1 h-1 rounded-full bg-[#e37756]"></span>
                     <h5 className='text-[12px] text-[#e37756]'>{items.distance}</h5>
                 </div>

              </div>

               <div className='flex gap-4 items-center'>
                  <IoIosSend  className='text-[20px]'/>
                  <MdCall className='text-[20px]'/>


               </div>

            </div>
            <div className='mx-4 capitalize'>
               <h5>lower ground floor, GT square, jaipur-302017</h5>

               {items.KM.dots}

            </div>
           </div>
            
         </div>
         </div>
             )
          })}

           <div onClick={()=>setShop(!getShop)} className="button-bg mt-3  p-0.5     transition duration-300 hover:bg-[#90a4fd] active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table  mx-auto py-2.5 text-center uppercase text-white rounded-full font-medium ">
                    close
                </button>
            </div>
        
      </div>

      
    </div>
  )
}
