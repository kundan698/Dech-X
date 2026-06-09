'use client'
import Link from 'next/link'
import React, { use, useEffect, useState } from 'react'
import { GiftData } from '../page'
import { useParams } from 'next/navigation'

export default function page() {
   const [getData,setData] = useState([])
   const id = useParams()

   const slug = id.slug
   let slugData = ()=>{
      setData(GiftData.map((items)=>items.slug))
   }
   useEffect(()=>{
      slugData()
   },[slug])

   let filterData = GiftData.filter((ele)=>ele.slug==slug)
  return (
    <div className='p-6 mt-[4%]'>
        <div className='flex text-[#656565]'>
            <Link href={'/account'} className='hover:underline'>/account</Link>
            <Link href={'/gift-cards'} className='hover:underline'>/gift-cards</Link>
        </div>

         <div className='max-w-[500px] mx-auto mt-5 p-4'>
              <div>

                 {filterData.map((items)=>{
                   return(
                    <>
                     {items.gift}
                    </>
                   )
                 })}

              </div>
            </div>
    </div> 


  )
}
