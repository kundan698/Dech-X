'use client'
import React, { useState } from 'react'
import { faqs, GalleryData, ProductGallery, SizeChart } from '../Product-Details_Data/Product_Details'
import { FiPlus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { TbTruckDelivery } from "react-icons/tb";
import SizeModal from '../Modal/Location/SizeChart/SizeModal';
import StoresModal from '../Modal/StoresShop/StoresModal';
import Accourdion from '../Faq';





export default function page() {
    const [getChart,setChart] = useState(false)

    /* FAQ Section Data */

    
    const [getOpen,setOpen] = useState(-1)
    const showAns = (index)=>{
       console.log(index)
       setOpen(index)
    }
     const [getSize,setSize] = useState(null)

   

    /* FAQ closed  */
    const [getGallery,setGallery] = useState('tab1')
    const [getShop,setShop] = useState(false)
  return (
    <>
          {getShop ? <StoresModal getShop={getShop} setShop={setShop}/> : ''}
         {getChart ? <SizeModal getChart={getChart} setChart={setChart}/> : ''}
        <div className='grid grid-cols-2 mt-[7%]'>
           <div className='flex gap-3'>
              
              <div>
                 {ProductGallery.map((items,index)=>{
                     return(
                        <>
                         <div className='h-[100px] w-[100px] mb-2 rounded '>
                             <img onClick={()=>setGallery(items.id)} src={items.image} key={index} alt="" className={`${getGallery==items.id ? 'h-full w-full rounded border-2 border-solid border-[#e34242]' : 'h-full w-full rounded'}`}/>
                         </div>
                        </>
                     )
                 })}

              </div>
               
             <div>
                 
                {GalleryData[getGallery]}

             </div>
                
           </div>

            <div className='details'>
               <div className='basis-[20%] '>

               </div>
                <div className='basis-[60%] '>
                    <div className='flex justify-between'>
                        <h5 className=' text-[18px]'>Blue Baggy Jeans</h5>
                        <h5 className=' text-[18px]'>₹1499</h5>

                    </div>
                     <div className='flex gap-3'>
                         <div className='flex w-[70px] bg-black justify-center items-center text-white'>
                            <h5>5.0</h5>
                         </div>
                          <div>
                            <h5 className='hover:underline'>1 Rating and 1 Review</h5>
                          </div>
                     </div>


                     <div>
                        <h5 className='text-center p-3 uppercase font-bold'>Colors</h5>
                        <div className='flex gap-1 justify-center'>

                            <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-02_1.jpg?v=1759163608&quality=80" alt=""  className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]'/>
                            <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-06_1.jpg?v=1759163614&quality=80" alt="" className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]'/>
                            <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-01_1.jpg?v=1759163604&quality=80" alt="" className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]'/>

                        </div>

                         <div className='flex justify-evenly items-center mb-4'>
                             <h5 className='text-center p-3 uppercase font-bold'>sizes
                                
                             </h5>
                             <h5 onClick={()=>setChart(!getChart)} className=' hover:bg-[#efebfd] mx-4 p-1 uppercase underline'>size chart</h5>
                         </div>

                         <div className='flex gap-4 justify-center mb-2 mx-auto max-w-[300px]'>
                             {SizeChart.map((sizes,index)=>{
                                 return(
                                    <h4 onClick={()=>setSize(sizes.id)} key={index} className={`${getSize==sizes.id ? 'border-1 bg-[#000] text-white w-[100px] border-solid border-[#121212] text-center uppercase' : 'border-1 w-[100px] border-solid border-[#121212] text-center uppercase'}`}>{sizes.size}</h4>
                                 )
                             })}
                            
                         </div>

                         <div className='flex gap-4 items-center justify-center mx-auto max-w-[300px]'>
                            <TbTruckDelivery className='text-[#f86a36]'/>
                            <p className='text-[12px]'>FREE 1-2 day delivery on 5k+ pincodes</p>


                         </div>

                        <div className="button-bg mt-3  p-0.5 hover:scale-105 transition duration-300 active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table  mx-auto py-2.5 text-center uppercase text-white rounded-full font-medium ">
                    add to bag
                </button>
            </div>
                     </div>



                     <div>
                       {faqs.map((ele,index)=>{
                 return(
                   <>
                    <Accourdion ele={ele} onClick={()=>showAns(index)} isOpen={getOpen===index}/>
                   </>
                 )
               })}
                     </div>

                     <div className='flex justify-between p-2 mt-6'>
                        <h5 type='button' onClick={()=>setShop(!getShop)} className='uppercase p-2 text-[14px]'>shop from near by stores</h5>
                        <button  type='button' onClick={()=>setShop(!getShop)} className='uppercase p-2 underline text-[14px]'>check availability</button>
                     </div>
                     
               </div>
                <div className='basis-[20%] '>

               </div>
            </div>
        </div>
       
    </>
  )
}
