'use client'
import React, { useState } from 'react'
import { SizeChartDatas, SizeTabs } from './SizeModalData'
import { RxCross1 } from "react-icons/rx";

export default function SizeModal({setChart,getChart}) {
   const [getSizeTabs,setSizeTabs] = useState(null)
  return (
    <div>
        <div className='bg-[rgba(0,0,0,0.5)] fixed h-[600px] top-0 w-full z-[999]' onClick={()=>setChart(!getChart)}>

        </div>
         <div className='bg-[#fff] p-4 animate__animated animate__fadeInUpBig w-[700px] fixed z-[999] top-[20%]  left-[30%]'>
            <RxCross1 className='absolute  right-0 top-[-22px] text-[20px] text-[#7d7b7b text-[#c7c6c6] hover:bg-[#f34545] cursor-pointer w-[30px] ' onClick={()=>setChart(!getChart)}/> 

           <div className='flex justify-evenly p-2 bg-[#c6f9bb] rounded shadow  uppercase font-semibold gap-5'>
                {SizeTabs.map((items,index)=>{
                   return(
                     <>
                      <div className={`${getSizeTabs==items.id ? '' :''}`}>
                        <h5 onClick={()=>setSizeTabs(items.id)} className={`${getSizeTabs==items.id ? 'bg-[#064312] text-white cursor-pointer  rounded-[20px] w-[200px] text-center p-2  shadow-lg ' :'border-1 hover:bg-[#064312] cursor-pointer border-solid hover:text-white border-[#000] w-[200px] text-center p-2'}`}>{items.data}</h5>
                      </div>
                     </>
                   )
                })}
           </div>

           <div>
              {SizeChartDatas[getSizeTabs]}
           </div>

         </div>
    </div>
  )
}
