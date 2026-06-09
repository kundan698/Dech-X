'use client'
import React, { useContext, useEffect, useState } from 'react'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
/* import { AccountTabsData,  Online_Datas, StoresOnline } from './AccountTabs'; */
import { LiaUsersSolid } from "react-icons/lia";
import { GiMoneyStack } from "react-icons/gi";
import { AiFillGift } from "react-icons/ai";
import { FiLogOut } from "react-icons/fi";
import Link from 'next/link';
/* import AddressSearchModal from '../Modal/AddressSearch/AddressSearchModal';  */
/* import { AccountTabsData } from '../AccountTabs'; */
import AddressSearchModal from '@/app/Modal/AddressSearch/AddressSearchModal';
import { AccountTabsData, Online_Datas, StoresOnline } from './AccountTabs';
import { SnitchContext } from '../ContextApi/Context';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { IoWallet } from "react-icons/io5";


export default function page() {
     const {getLoginToken, setLoginToken, Cart, setCart, Wishlist, setWishlist} = useContext(SnitchContext)
     const [getAccount,setAccount] = useState('tab1')
     const [getOnline,setOnline] = useState('data1')
     const [getAddress,setaddress] = useState(false)
    


      let AssuredData = [
         {id:1, data:'Join the exclusive X club', icon: <> <LiaUsersSolid  className='text-[20px]'/></>},
         {id:2, data:'Assured cashback on every order', icon: <> <GiMoneyStack  className='text-[20px]'/>
 </>},
          {id:3, data:'Win free gifts for order streaks', icon: <> <AiFillGift  className='text-[20px]'/>
 </>},


      ]


      let [getWishCart, setWishCart] = useState([])
      let [path,setPath] = useState('')

      let ViewProduct = ()=>{
          axios.get(`http://localhost:4444/websites/casual-jeans-product/casual-product-find`)
          .then((res)=>{
             return res.data
          })
          .then((FinalRess)=>{
             if(FinalRess.status==1){
                setWishCart(FinalRess.data)
                setPath(FinalRess.path)
             } 
          })
      }

      let items = Wishlist.map((item)=>item)
      let id = items.map((id)=>id.id)
      let Delete = ()=>{
          console.log(id)
      }

      let CheckProduct = Cart.filter((itms)=>itms.id==items._id)
      let [getQuantity,setQuantity] = useState(CheckProduct.length>=0 ? 1 : CheckProduct[0].QTY)

       let AddToCart = (()=>{
          if(CheckProduct.length>=0){
            let obj = {
               QTY : getQuantity,
               id : items._id,
               ProductName : items.Productame,
               Price : items.Price,
               ProductImage :path+items.ProductImage,

            }
            setCart([...Cart,obj])
              
          }
       })
       useEffect(() => {
        // Item available hai cart me
        if (CheckProduct.length === 1) {
          // Quantity = 0 → remove item
          if (getQuantity < 1) {
            let removeItem = Cart.filter((ele) => ele.id !== items._id);
            setCart(removeItem);
            
            
            return;
          }
      
          // Update quantity
          let updated = Cart.map((ele) => {
            if (ele.id === items._id) {
             
              return {...ele, QTY: getQuantity };
              
            }
            return ele;
          });
      
          setCart(updated);
        }
      }, [getQuantity]);

      useEffect(()=>{
          ViewProduct()
      },[getWishCart])

      const Online_Datas = {
        data1: (
          <>
            <div className="px-4 py-4">
      
              {Cart.length >= 1 ? (
                <div className="space-y-5">
                  {Cart.map((items, index) => {
                    return (
                      <div
                        key={index}
                        className="max-w-[550px] mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition duration-300"
                      >
                        <div className="flex gap-4 p-4 items-center">
      
                          {/* Product Image */}
                          <div className="bg-gray-100 rounded-2xl p-2">
                            <img
                              src={items.ProductImage}
                              alt="Product"
                              className="h-[120px] w-[120px] object-cover rounded-xl"
                            />
                          </div>
      
                          {/* Product Info */}
                          <div className="flex-1">
                            <h4 className="text-[18px] font-bold text-gray-800">
                              {items.ProductName}
                            </h4>
      
                            <p className="text-[14px] text-gray-500 mt-1">
                              {items.ProductDescription || "Premium Quality Product"}
                            </p>
      
                            <div className="flex items-center justify-between mt-4">
                              <p className="text-[20px] font-bold text-green-600">
                                ₹{items.ProductPrice}
                              </p>
      
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[12px] font-semibold">
                                Ordered
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  <div className="animate__animated animate__fadeIn">
      
                    {/* Warning Banner */}
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-xl shadow-md">
                      <p className="text-white text-center text-[13px] font-medium">
                        🔒 Stay safe! Ignore fraudulent calls demanding extra charges or prizes.
                      </p>
                    </div>
      
                    {/* Empty State Card */}
                    <div className="max-w-[450px] mx-auto mt-8 bg-white rounded-3xl shadow-2xl p-6 text-center">
      
                      <img
                        src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQNNmMzdaGwa9r7V71sOTDMraN7bONSa9J9vNYV5kdZ3N6qXfub"
                        alt="No Orders"
                        className="w-[180px] mx-auto"
                      />
      
                      <h5 className="text-[24px] font-bold text-gray-800 mt-5 uppercase">
                        No Orders Yet!
                      </h5>
      
                      <p className="text-gray-500 text-[14px] mt-3 leading-6">
                        You haven’t placed an order with us. Start shopping to discover
                        your style and enjoy great deals.
                      </p>
      
                      {/* Premium Button */}
                      <div className="mt-6">
                        <button
                          type="submit"
                          className="px-10 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold uppercase shadow-lg hover:scale-105 transition duration-300"
                        >
                          Start Shopping
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        ),
      
        data2: (
          <>
            <div className="max-w-[450px] mx-auto animate__animated animate__fadeIn mt-[10%] px-4">
              <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
      
                <img
                  src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRj1itRg60p-j8NvTe3r0dVzNZcxmcd5fDJ3lVqUrHqGhk-otYk"
                  alt="No Purchase"
                  className="h-[150px] w-[150px] mx-auto"
                />
      
                <h4 className="text-[22px] font-bold capitalize mt-5 text-gray-800">
                  No Store Purchases Yet
                </h4>
      
                <p className="text-[14px] text-gray-500 mt-2">
                  Make a purchase at a Snitch store to see them here
                </p>
      
                <button className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold shadow-lg hover:scale-105 transition duration-300">
                  Visit Store
                </button>
              </div>
            </div>
          </>
        ),
      };



     /* tab data    */

     const AllTab_Datas$_Account = {
            tab1:(
              <>

                <div className='p-4'>
                   <div className='overview'>
                     <div className='flex justify-between items-center p-4'>

                       <p className='text-[18px] text-white'>Welcome <span className='text-[white] font-semibold'>Kundan</span></p>
                        <div>
                           <img src="https://www.dechx.in/cdn/shop/files/5.png" alt=""  className='h-[30px] w-[150px] rounded shadow-2xl'/>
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
                        <div className='border-b-4  p-1 border-solid border-[#069b4e]'></div>
                      </div>
                      <div>
                         <AiFillGift  className='text-[20px] text-white'/>
                      </div>

                     </div>
                   </div>
                   </div>

                   <div className='grid grid-cols-3'>
                     
                     
                       
                      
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
  <div className="bg-[#f5f5f6] min-h-screen py-6 px-4 animate__animated animate__fadeIn">

    <div className="max-w-[750px] mx-auto bg-white rounded-lg shadow-sm border border-[#eaeaec] overflow-hidden">

      {/* Header */}
      <div className="border-b border-[#eaeaec] p-6">

        <div className="flex items-center gap-4">

          <div className="relative">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
              className="h-[80px] w-[80px] rounded-full object-cover border"
            />

            <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-white shadow border text-[12px]">
              ✏️
            </button>
          </div>

          <div>
            <h3 className="text-[22px] font-bold text-[#282c3f]">
              Kundan Kumar
            </h3>
            <p className="text-[14px] text-[#7e818c]">
              Manage your profile information
            </p>
          </div>
        </div>
      </div>

      {/* Basic Details */}
      <div className="p-6 border-b border-[#eaeaec]">

        <h4 className="text-[18px] font-bold text-[#282c3f] mb-5">
          Basic Details
        </h4>

        <div className="space-y-4">

          <div>
            <label className="block text-[13px] text-[#7e818c] mb-1">
              Full Name
            </label>
            <input
              type="text"
              
              className="w-full h-12 px-4 border border-[#d4d5d9] rounded bg-white outline-none focus:border-[#ff3f6c]"
            />
          </div>

          <div>
            <label className="block text-[13px] text-[#7e818c] mb-1">
              Mobile Number
            </label>
            <input
              type="text"
             
              className="w-full h-12 px-4 border border-[#d4d5d9] rounded bg-white outline-none focus:border-[#ff3f6c]"
            />
          </div>

          <div>
            <label className="block text-[13px] text-[#7e818c] mb-1">
              Email Address
            </label>
            <input
              type="email"
             
              className="w-full h-12 px-4 border border-[#d4d5d9] rounded bg-white outline-none focus:border-[#ff3f6c]"
            />
          </div>

        </div>
      </div>

      {/* Personal Details */}
      <div className="p-6">

        <h4 className="text-[18px] font-bold text-[#282c3f] mb-5">
          Personal Details
        </h4>

        <div className="space-y-4">

          <div>
            <label className="block text-[13px] text-[#7e818c] mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              className="w-full h-12 px-4 border border-[#d4d5d9] rounded bg-white outline-none focus:border-[#ff3f6c]"
            />
          </div>

          <div>
            <label className="block text-[13px] text-[#7e818c] mb-1">
              Anniversary
            </label>
            <input
              type="date"
              className="w-full h-12 px-4 border border-[#d4d5d9] rounded bg-white outline-none focus:border-[#ff3f6c]"
            />
          </div>

          {/* Gender Selection */}
          <div>
            <label className="block text-[13px] text-[#7e818c] mb-3">
              Gender
            </label>

            <div className="flex gap-3 flex-wrap">
              <button className="px-6 py-2 border rounded-full border-[#ff3f6c] text-[#ff3f6c] font-medium">
                Male
              </button>

              <button className="px-6 py-2 border rounded-full border-[#d4d5d9] text-[#282c3f] font-medium">
                Female
              </button>

              <button className="px-6 py-2 border rounded-full border-[#d4d5d9] text-[#282c3f] font-medium">
                Others
              </button>
            </div>
          </div>

          {/* Save Button */}
          <button className="mt-6 w-full sm:w-auto px-12 py-3 bg-[#ff3f6c] text-white font-bold rounded hover:bg-[#e7335f] transition">
            SAVE DETAILS
          </button>

        </div>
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

            tab4: (
  <>
    {Wishlist && Wishlist.length >= 1 ? (
      <div className="max-w-[800px] mx-auto">
        {Wishlist.map((items, index) => {
          return (
            <div
              key={index}
              className="flex gap-4 p-4 mb-4 bg-white rounded-lg shadow-2xl border border-[#ccc]"
            >
              {/* IMAGE */}
              <div className="w-[140px] h-[140px] flex-shrink-0">
                <img
                  src="http://localhost:4444/Uploads-Image/ProductJeanssubcate/1764690315036.jpg"
                  alt="no preview"
                  className="h-full w-full object-cover rounded-md"
                />
              </div>

              {/* DETAILS */}
              <div className="flex flex-col justify-center">
                <h4 className="text-[16px] font-semibold text-gray-800">
                  {items.ProductName || "Daejoo Automotive Pvt Ltd"}
                </h4>

                <p className="text-[13px] text-gray-500 mt-1">
                  Guindy, Chennai, Tamil Nadu
                </p>

                <p className="text-[15px] font-bold text-[#2874f0] mt-2">
                  ₹{items.Price || "N/A"}
                </p>
                <div className='flex gap-4 items-center'>
                  <div>
                    <button 
                      type="button" onClick={Delete}
                      className="bg-[#ff3d00] text-white px-4 py-2 rounded-md mt-3 hover:bg-[#e63600] cursor-pointer transition duration-300">Remove</button>
                  </div>
                   <div>

                     <div>
                {CheckProduct.length == 0 ?
                  <button type='button' onClick={AddToCart} className='bg-[#064312] table mx-auto w-[400px] mt-4 rounded-[4px] text-white text-center p-4 cursor-pointer'>Add to Bag</button>
                  :

                  <>

                    <>

                      <div className=" flex mx-[25%] justify-between cursor-pointer bg-[#064312] w-[200px] items-center gap-3  mt-3 p-4 rounded-[4px]" >
                         
                           
                             <button type='button' className='btn btn-dark w-[400px] cursor-pointer  p-1 text-center text-[18px] text-white' onClick={() => {
                          if (getQuantity >= 1) {
                            setQuantity(getQuantity - 1)
                          }
                        }}>-</button>
                         

                       

                          <h6 className='text-white text-center  text-[18px]'>{getQuantity}</h6>
                       

                       
                         <button title='' type='button' disabled={getQuantity >= 5} className='btn cursor-pointer btn-dark mx-[30px] text-white text-center  p-1 text-[18px]' onClick={() => {
                          if (getQuantity<=5) {
                            setQuantity(getQuantity + 1)
                          }
                        }}>+</button>
                        
                         </div>
                        
                    

                    </>

                  </>


                }

              </div>
                   
                   </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    ) : (
      <>
        <div className="max-w-[600px] mx-auto animate__animated animate__fadeIn mt-[5%]">
          <h6 className="text-center font-bold uppercase p-4">
            Wishlist
          </h6>

          <div className="text-center">
            <img
              src="https://d1ukuhxlv0lfsa.cloudfront.net/app_assets/error_screens/empty_wishlist.png"
              alt="empty wishlist"
              className="h-[250px] w-[250px] mx-auto"
            />

            <h4 className="text-[18px] mb-3 font-bold uppercase mt-3">
              YOUR WISHLIST IS EMPTY
            </h4>

            <p className="text-[12px] text-gray-500">
              Your style radar's primed and ready, but the wishlist whispers for some fashionable company.
            </p>

            <div className="button-bg mt-4 p-0.5 transition duration-300 hover:bg-[#90a4fd]">
              <button
                type="submit"
                className="px-8 text-[18px] mx-auto uppercase text-white rounded-full font-bold py-2.5 block"
              >
                Start Wishlisting
              </button>
            </div>
          </div>
        </div>
      </>
    )}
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
            tab8:(
               <>
                <div>

                   <div className='max-w-[500px] mx-auto '>

                     <div className=''>

                        <h5 className='uppercase text-center font-bold'>Rate & Review</h5>

                       <div>
                          <img src="https://feedbaq.in/wp-content/uploads/2023/02/Feedbaq-1024x1024.png" alt="" className='h-[400px] w-[400px]'/>

                       </div>

                       <div >
                           <h5 className='uppercase font-bold text-center'>NO PRODUCTS TO REVIEW YET</h5>
                           <p className='text-center text-[12px] p-2'>You've reviewed all your past orders or haven't ordered yet. Shop now and share your feedback</p>
                       </div>
                     
                     </div>
                   
                   
                   </div>
                
                </div>
               
               </>
            )
           
       
       }

     /* tab data close */


     const Route = useRouter()

     useEffect(()=>{
        if(!getLoginToken==''){
            
             Route.push('/login')
        }
      },[getLoginToken]) 


      let [Loading,setLoading] = useState(true)

      useEffect(()=>{
         if(Loading==true){
            setInterval(()=>{
               setLoading(false)
            },3000)
         }
      },[Loading])

      if(Loading){
         return(
          <>
           <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.7)] backdrop-blur-sm">

<div className="relative h-[80px] w-[80px]">
  
  <span className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#4285F4] animate-spin"></span>

  <span
    className="absolute inset-0 rounded-full border-[3px] border-transparent border-r-[#EA4335] animate-spin"
    style={{
      animationDuration: "1.1s"
    }}
  ></span>

  <span
    className="absolute inset-0 rounded-full border-[3px] border-transparent border-b-[#FBBC05] animate-spin"
    style={{
      animationDuration: "1.2s"
    }}
  ></span>

  <span
    className="absolute inset-0 rounded-full border-[3px] border-transparent border-l-[#1ba640] animate-spin"
    style={{
      animationDuration: "0.5s"
    }}
  ></span>

</div>

           </div>
          
          </>
         )
      }

      
     
  return (
    <div>
         <div className=''>
         <div className="max-w-[380px]  bg-[#f3f4f6] p-4 rounded-2xl">

{/* Profile Section */}

</div>
         </div>
        {getAddress ? <AddressSearchModal getAddress={getAddress} setaddress={setaddress}/> :''}
        <div className='grid grid-cols-[25%_auto] gap-4 p-4 mt-[5%] max-w-[1320px] mx-auto border-1 border-solid border-[#ccc] rounded mb-4'>

           <div className='bg-[#d4ffd4] rounded p-3 h-[500px] overflow-y-scroll'>
           <div className="flex items-center gap-4 mb-4 ">
  <div className="w-12 h-12 rounded-full bg-[#b8ffc1] mt-[15%] flex items-center justify-center">
    <img src="data:image/svg+xml;utf8,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%20%20%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%224%22%20fill%3D%22%2316a34a%22%3E%3C%2Fcircle%3E%0A%20%20%3Cpath%20d%3D%22M4%2020c0-4%204-6%208-6s8%202%208%206%22%20fill%3D%22%2316a34a%22%3E%3C%2Fpath%3E%0A%3C%2Fsvg%3E" alt="" />
    
  </div>

  <div className='mt-5'>
    <h3 className="font-semibold text-[18px] ">Kundan Kumar</h3>
    <p className="text-gray-500 text-[14px]">+91 9693627042</p>
  </div>
</div>

{/* Card */}
<div className="bg-white rounded-2xl p-4 shadow-sm mb-5">

  {/* Top Row */}
  <div className="flex items-center justify-between mb-3">
    <div className="flex items-center gap-2">
      <div className=" w-5 h-5 rounded-md">
      <IoWallet />

      </div>
      <h4 className="font-semibold text-[15px]">
        Dech-X Cash & Gift Card
      </h4>

    </div>

    <span className="text-gray-400 text-lg">›</span>
  </div>

  {/* Divider */}
  <div className="border-t border-dashed border-gray-300 my-3"></div>

  {/* Bottom Row */}
  <div className="flex items-center justify-between">
    <p className="text-gray-600 text-[14px]">
      Available Balance: <span className="font-semibold text-black">₹0</span>
    </p>

    <button
      className="
        bg-[#198306] text-white text-[14px] px-4 py-2 rounded-xl
        hover:bg-gray-800 active:scale-95
        transition-all duration-300
      "
    >
      Add Balance
    </button>
  </div>

</div>

               {AccountTabsData.map((items,index)=>{
                  return(
                     

                      <div onClick={()=>setAccount(items.id)} key={index} className={`${getAccount==items.id ? 'flex bg-[#fff] border-1 text-[#0a7216] border-solid border-[#08690c] p-3  rounded-2xl  shadow-2xl  cursor-pointer justify-between relative  mb-2 items-center ' : 'flex cursor-pointer justify-between p-3 mb-2 relative items-center'}`}>
                 <Link href={`/account`} className='uppercase'>{items.tabName}</Link>
                  <div className={`${getAccount==items.id ? 'absolute ' :''}`}>

                  </div>
                   {getAccount==items.id.tab1 ? '' : <MdOutlineKeyboardArrowRight  className='text-[20px]'/>}
                 
                    </div>
                     
                
                  )
               })}

               
              
               <>

               <div className="w-full p-2">
  <button
    type="button"
    onClick={() => {
      localStorage.removeItem('token')
      setLoginToken('')
    }}
    className=" cursor-pointer
      group relative w-full overflow-hidden
      flex items-center justify-center gap-3
      px-6 py-3 rounded-2xl
      bg-gradient-to-r from-[#e65f16] to-[#d40707]
      text-white font-semibold uppercase tracking-wide
      shadow-lg
      transition-all duration-500 ease-in-out
      hover:scale-[1.03] active:scale-95
    "
  >
    {/* Glow Border */}
    <span className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/30 transition-all duration-500" />

    {/* Shine Effect */}
    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition duration-500" />

    {/* Sliding Light */}
    <span className="absolute inset-0 translate-x-[-120%] group-hover:translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000" />

    {/* Text */}
    <span className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
      Sign out
    </span>

    {/* Icon */}
    <FiLogOut
      className="
        relative z-10 text-lg
        transition-all duration-300
        group-hover:translate-x-2 group-hover:rotate-12
      "
    />
  </button>
</div>    
               </>
             
            </div>  

            

             <div className='border-1 border-solid border-[#ccc] p-3'>
                 {AllTab_Datas$_Account[getAccount]}
            </div>          

        </div>
    </div>
  )
}