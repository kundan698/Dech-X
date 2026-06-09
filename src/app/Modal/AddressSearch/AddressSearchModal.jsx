'use client'
import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";



export default function AddressSearchModal({getAddress,setaddress}) {
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.3)] fixed h-[700px] w-full top-0 z-[99]' onClick={()=>setaddress(!getAddress)}>

        </div>
         <div className='bg-white fixed  h-[450px] w-[550px] z-[9999] left-[30%] top-[20%]'>
             <RxCross1 className='absolute right-[10px] top-[6px] font-thin cursor-pointer' onClick={()=>setaddress(!getAddress)}/>

             <div className='max-w-[500px] mt-8 bg-[#fffefe] shadow-2xl rounded-[8px] p-4 mx-auto'>
                 <form action="">
                    <div className="w-full   rounded h-10  gap-3 flex items-center">
            <div className="flex items-center h-full w-[400px] text-sm bg-white border border-gray-500/30 rounded">
                <button type="button" className="h-full px-3">
                    <IoIosSearch  className='text-[20px] text-[#545353]'/>

                </button>
                <input autoFocus className="outline-none text-gray-500 bg-transparent h-full w-full" type="text" placeholder="Search for delivery area" />
            </div>
            <button type="button" className="h-full rounded w-24 text-sm text-white/90 bg-[#000] font-medium">
               Search
            </button>
        </div>
                 </form>

                
             </div>
               <h6 className='p-4 text-[20px] m-3 uppercase font-bold'>Saved Addresses</h6>
         </div>
    </div>
  )
}
