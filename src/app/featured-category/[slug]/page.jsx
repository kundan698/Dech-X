'use client'

import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { FaAngleRight } from "react-icons/fa6";


export default function page() {


  let Params = useParams()
  let slug = Params.slug

  let [getFeature,setFeature] = useState([])
  let [getPath,setPath] = useState('')

   const findFeatureData = () => {
    axios.get(`http://localhost:4444/websites/feature-product/find-product-feature/${slug}`)
    .then((ress)=>{
       return ress.data
    })
    .then((finalRes)=>{
        if(finalRes.status == 200){
          setFeature(finalRes.ProductData)
          setPath(finalRes.path)
        }
    })
   }

   useEffect(()=>{
    findFeatureData()
   },[slug])

   let [getTrue,setTrue] = useState(false)
   let GetTimeLime = ()=>{
       setInterval(()=>{
          setTrue(true)
       },5000)
   }

   useEffect(()=>{
      GetTimeLime()
   },[getTrue])
  return (
    <div className='mt-[5%]'>
        <div>
          <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/shop_your_size2_1.jpg?v=1773041954" alt="" className='w-[100%]'/>
        </div>
       <div className='grid grid-cols-[15%_auto] mt-[1%] gap-4'>

         <div className='border-1 pt-3 border-solid border-[#cccc] rounded-2xl p-4 '>

         </div>


          
          <div>

          
              

             {getFeature.length>=1 ? 

              getFeature.map((items,index)=>{
                 return(
                   <>

                    <FeatureProduct items={items} path = {getPath}  key={index} slug={slug}/>
                   
                   </>
                 )
              })
             
             
             :

               <div>

                <h1 className='text-[14px] flex text-center uppercase items-center '> <Link href={'/'} className='text-[12px] text-[#09850b] text-center block underline cursor-pointer'> Home</Link> <FaAngleRight />
 {slug}</h1>
                 
                <div className="flex justify-center items-center col-span-5 h-[300px]">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#236405] border-r-transparent"></div>
          </div>
               </div>
              
            }

          </div>


       </div>
    </div>
  )
}


let FeatureProduct = ({slug, items, path})=>{
    return(

      <>

      <div>
                
               <div className=''>
                 <h1 className='text-[14px] flex text-center uppercase items-center '> <Link href={'/'} className='text-[12px] text-[#09850b] text-center block underline cursor-pointer'> Home</Link> <FaAngleRight />
 {slug}</h1>
              
               </div>
               <div className='grid grid-cols-4 g-2 mt-4'>

                 <div className='bg-[#ffffff]   imgs3 rounded-t-[8px]   h-[400px] w-[100%] border-1 border-solid border-[#abababcc]'>
                  <div className='  '>
                  <Link href={`/feature-product-details/${items._id}`} className='cursor-pointer'>
                    <img src={path+items.ProductImage} alt=""  className='h-[300px] w-full object-cover rounded '/>
                  </Link>

                   <div className='p-1 mt-3'>
                       <div className=''>
                        <p className='text-[10px] text-[#1a910a]'>Sponsored</p>
                        <h1 className='text-[14px] font-bold text-[#000000]'>Nukila Tail</h1>
                         
                       </div>
                       <div className='flex justify-between items-center'>
                          <p className='text-[12px] text-[#000000]'>Nukila Tail</p>
                      <p className='text-[16px] font-bold text-[#09850b]'>$29.99</p>
                       </div>
                   </div>
                 </div>
                 </div>
                   
                   

               </div>
          </div>
      
      
      </>

    )
}
