/* 'use client'
import React, { useState } from 'react'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { LiaUsersSolid } from "react-icons/lia";
import { GiMoneyStack } from "react-icons/gi";
import { AiFillGift } from "react-icons/ai";
import Link from 'next/link';
import { AccountTabsData, Online_Datas, StoresOnline } from '../AccountTabs';
import AddressSearchModal from '@/app/Modal/AddressSearch/AddressSearchModal';
 */

 
/* export default function page() {
     const [getAccount,setAccount] = useState(null)
     const [getOnline,setOnline] = useState('data1')
     const [getAddress,setaddress] = useState(false)


      let AssuredData = [
         {id:1, data:'Join the exclusive X club', icon: <> <LiaUsersSolid  className='text-[20px]'/></>},
         {id:2, data:'Assured cashback on every order', icon: <> <GiMoneyStack  className='text-[20px]'/>
 </>},
          {id:3, data:'Win free gifts for order streaks', icon: <> <AiFillGift  className='text-[20px]'/>
 </>},


      ]



     /* tab data    */

    /*  const AllTab_Datas$_Account = {
            tab1:(
              <>

                <div className='p-4'>
                   <div className='overview'>
                     <div className='flex justify-between items-center p-4'>

                       <p className='text-[18px] text-white'>Welcome <span className='text-[white] font-semibold'>Kundan</span></p>
                        <div>
                           <h5 className='uppercase text-white text-[25px] '>dech- <span className='text-[#086105]'>x</span></h5>
                        </div>

                     </div>
                     <div>
                        {AssuredData.map((items, index)=>{
                            return(

                              <div key={index} className='flex gap-2 items-center text-white p-2'>
                         <div>
                           {items.icon}

                         </div>
                          <div>
                             <p className ='text-[14px]'>{items.data}</p>
                          </div>
                       </div>
                            )
                        })}


                        
                       

                       
                     </div>

                     <div>
                     <p className='text-[14px] text-white p-2 '>Shop ₹5000 more to become a X member. More Details</p>

                     <div className='grid grid-cols-[90%_auto] gap-3 p-2 items-center'>

                      <div>
                        <div className='border-b-4  p-1 border-solid border-[#ccc]'></div>
                      </div>
                      <div>
                         <AiFillGift  className='text-[20px] text-white'/>
                      </div>

                     </div>
                   </div>
                   </div>

                   <div className='grid grid-cols-3'>
                     
                     
                         {AccountTabsData.map((items,index)=>{
                           return(
                             <>

                              <div className='border-1 rounded p-2'>
                                    <div className='p-2'>
                                      <Link href={items.link}>
                                         <p className='text-center font-bold ' >{items.tabName}</p>
                                        <p className='text-[14px] '>Track and manage your purchases</p>
                                      </Link>
                                    </div>
                                 
                              </div>
                             
                             </>
                           )
                         })}
                      
                   </div>

                   

                   <div>
                     <video autoPlay muted loop className='  w-full h-full object-cover'>
                       <source  src='/gift/4cbc2900b8844.mp4' type='video/mp4'/>
                     </video>
                   </div>
                </div>
              
              </>
            ),
            tab2:(
               <>
       
                <div className="animate__animated animate__fadeIn">
                    <div>
                        <h5 className="text-center uppercase mb-3 font-bold">profile</h5>
                    </div>
                  <div>
                    <div className="border-1 max-w-[700px] mb-2 mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                       <p className="text-[14px] text-[#7f838c]">kundan</p>
                    </div>
                     <div className="border-1 max-w-[700px] mb-2 mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                       <p className="text-[14px] text-[#7f838c]">+91-9693627042</p>
                    </div>
                    <div className="border-1 max-w-[700px] mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                       <p className="text-[14px] text-[#7f838c]">kundankkumar146@gmail.com</p>
                    </div>
                  </div>
                   <div className="max-w-[700px] mx-auto">
                        <h5 className="text-center uppercase mb-3 mt-5 font-bold">other details</h5>
                          
                          <label htmlFor="" className="block">Date of birth</label>
                         <div className=" text-sm max-w-[700px] mb-3 mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                         
                   <input className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" />
                   
               </div>
                     <label htmlFor="" className="block">Annivarsary</label>
                         <div className=" text-sm max-w-[700px] mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                         
                   <input className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" />
                   
                        </div>
       
                        <label htmlFor="" className="block">Gender</label>
                         <div className=" text-sm max-w-[700px] mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                         
                   <select className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" >
                        <option value="">select</option>
                        <option value="">Male</option>
                         <option value="">Female</option>
                          <option value="">Others</option>
                      </select>
                   
                        </div>
       
                        <div  className="button-bg mt-3  p-0.5     transition duration-300 hover:bg-[#90a4fd] active:scale-100">
                         <button type='submit' className="px-8 text-[20px] table  mx-auto py-2.5 text-center uppercase text-white rounded-full font-medium ">
                           update
                       </button>
                   </div>
                    </div>
                </div>
               
               </>
            ),
            tab3:(
                <>
                 <div className='max-w-[800px] animate__animated animate__fadeIn mx-auto border-b-2 border-solid border-[#ccc]'>
                   <div className='max-w-[450px] mx-auto '>
                     <div className='flex justify-between mb-3 '>

                        {StoresOnline.map((items,index)=>{
                             return(
                                <>
                                 <div onClick={()=>setOnline(items.id)} className={`${getOnline==items.id ? 'capitalize text-center font-bold relative text-[#e16e50]' : 'capitalize relative font-bold text-[#adadad]'}`}>{items.dataname}
                                    <div  className={`${getOnline==items.id ? 'bottom-[-14px] absolute h-[2px] w-[400px] left-[-175px] bg-[#e16e50]' :''}`}>

                                 </div>
                                 </div>

                                 

                                </>
                             )
                        })}

                         
 
                    </div>
                   </div>

                    
                 </div>

                 <div>
                    {Online_Datas[getOnline]}
                 </div>
                
                </>
            ),

             tab4:(
        <>
          <div className="max-w-[600px] mx-auto animate__animated animate__fadeIn mt-[5%]">
               <h6 className="text-center font-bold uppercase p-4">Wishlist</h6>
             <div>
                 <img src="https://d1ukuhxlv0lfsa.cloudfront.net/app_assets/error_screens/empty_wishlist.png" alt=""  className="h-[250px] w-[250px] mx-[30%]"/>

                 <h4 className="text-[18px] mb-5 text-center font-bold uppercase mt-3">YOUR WISHLIST IS EMPTY</h4>
                 <p className="text-[12px] text-center">Your style radar's primed and ready, but the wishlist whispers for some fashionable company.</p>

                 <div className="button-bg   p-0.5     transition duration-300 hover:bg-[#90a4fd] active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table  mx-auto text-center uppercase text-white rounded-full font-bold py-2.5 ">
                    start wishlisting
                </button>
            </div>
             </div>
         </div>
        </>
            ),
            tab5:(
              <>
              
              <div>
                <div className='max-w-[300px] mx-auto mt-5'>
                    <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/shopping_icon_a1e2149f-72f2-4a68-92ac-b029774fc422.svg?v=1758011259&quality=80" alt="" />
                </div>
                <div>
                   <h5 className='text-center font-bold mb-5 text-[25px]'>LOCATION NOT FOUND</h5>
                   <p className='text-[12px] text-center'>Turn on your location to explore fashion with delivery available near you.</p>
                   <p className='text-center text-[#ef4444] font-semibold text-[12px]'>Location permission denied. Please enable it in your browser settings.</p>
                   <div className='flex gap-3 max-w-[800px] mt-5 mx-auto'>
                     <button className='bg-[#000] font-bold p-3 text-center text-white uppercase w-[400px] hover:bg-[#223547] duration-100 cursor-pointer'>enable location</button>
                     <button type='button' className='border-1 font-bold border-solid border-[#000] text-center uppercase p-3 w-[400px] hover:bg-[#f2f8fd] duration-100' onClick={()=>setaddress(!getAddress)}>search manually</button>
                   </div>
                </div>
              </div>
              
              </>
            ),
            tab6:(
              <>
               <div className='border-b-1 p-4 border-solid border-[#dcdbdb]'>
                  <h5 className='text-center font-bold uppercase p-4 text-[20px]'>refunds</h5>

                  <div className='p-4'>
                    <h4 className='font-bold text-[20px]'>₹0.00</h4>
                    <p className='text-[14px]'>Gift Card Balance : ₹0.00 </p>
                    <p className='text-[14px] mb-3'>Wallet Balance : ₹0.00</p>
                     <button className='text-[#fff] text-center  text-[14px] p-2 bg-[#7f7f7f]'>Transfer to Bank Account</button>
                     <p className='text-[14px] text-[#7f7f7f] mt-2'>Transfers to bank may take upto 3-5 working days.</p>


                  </div>
               </div>
              
              </>
            ),
           
       
       } */

     /* tab data close */

      
     
  /* return (
    <div>
        {getAddress ? <AddressSearchModal getAddress={getAddress} setaddress={setaddress}/> :''}
        <div className='grid grid-cols-[25%_auto] gap-4 p-4 mt-[5%] max-w-[1320px] mx-auto'>

           <div className='border-1 border-solid border-[#ccc] '>

               /* {AccountTabsData.map((items,index)=>{
                  return(
                     

                      <div onClick={()=>setAccount(items.id)} key={index} className={`${getAccount==items.id ? 'flex  cursor-pointer justify-between relative p-3 mb-2 items-center bg-[#f3f4f6]' : 'flex cursor-pointer justify-between p-3 mb-2 relative items-center'}`}>
                 <Link href={`/account/${items.link}`} className='uppercase'>{items.tabName}</Link>
                  <div className={`${getAccount==items.id ? 'absolute bg-[#1f9410] h-full w-[4px] left-0' :''}`}>

                  </div>
                   {getAccount==items.id.tab1 ? '' : <MdOutlineKeyboardArrowRight  className='text-[20px]'/>}
                 
                    </div>
                     
                
                  )
               })} */
              
             
             
           /*  </div>  

             <div className='border-1 border-solid border-[#ccc] p-3'>
                 {AllTab_Datas$_Account[getAccount]}
            </div>          

        </div>
    </div> */

 