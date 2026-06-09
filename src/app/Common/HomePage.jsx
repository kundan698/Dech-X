'use client'
import React, { useContext, useEffect, useState } from 'react'
import Responsive from '../Carousel/HomeCarousel'
import ContentSlider from '../Carousel/ContentSlider'
import TabData from '../TabCategory/TabData'
import Layout from '../Modal/LaoutModal/Layout'
import axios from 'axios'
import BannerSlider from '../Carousel/BannerSlider'
import PageLoader from '../Loader'
import Link from 'next/link'
import { SnitchContext } from '../ContextApi/Context'
import { RxCross1 } from "react-icons/rx";
import LiveChat from '../Modal/LiveChat'
import LocationModal from '../Modal/Location/LocationModal'
import { useRouter } from 'next/navigation'
import { IoChevronDown } from "react-icons/io5"
import { BsChatDotsFill } from "react-icons/bs"

export default function HomePage() {
  const { getLoginToken, SignInToken ,  getAddresses} = useContext(SnitchContext)

  let [getTshirt,setTshirt] = useState([])
  let [paths,setPaths] = useState('')

  let find_T_Shirt_Category = ()=>{
     axios.get(`http://192.168.43.201:4444/websites/t-shirt-product/find-Tshirt-web-cat`)
      .then((ress)=>{
         return ress.data
      })
     .then((finalRess)=>{
        if(finalRess.status== 1){
           setTshirt(finalRess.data)
           setPaths(finalRess.path)
           console.log(getTshirt,'t-shirt data')
           
        }
     })
  }

  useEffect(()=>{
     find_T_Shirt_Category()
  },[])


  const [showLoader, setShowLoader] = useState(true);
  const [getLayout, setLayout] = useState(true);
  const [getFeature, setFeature] = useState([]);
  const [getPath, setPath] = useState("");


  useEffect(() => {
    if (SignInToken !== '' && SignInToken !== undefined && SignInToken !== null) {
      setLayout(false)
    }
  }, [SignInToken])

  const findFeatureData = () => {
    axios
      .get("http://192.168.43.201:4444/websites/feature-product/find-feature-category")
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status === 200) {
          setFeature(finalRes.data);
          setPath(finalRes.path);
        }
      });
  };

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    findFeatureData();
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowLoader(false), 300);
          return 100;
        }
        return prev + 10;
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  let [getChat, setChat] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)

  let Router = useRouter()
  const [getLocation, setLocation] = useState(false)

  
  let [GetTopCat,setTopCat] = useState([])
  let Find_TopCat_Data = ()=>{
      axios.get(`http://192.168.43.201:4444/websites/top-products/find-top-category`)
      .then((ress)=>{
          return ress.data
      })
      .then((FinalRess)=>{
           if(FinalRess.status==1){
              setTopCat(FinalRess.data)
           }
      })
  }
  useEffect(()=>{
      Find_TopCat_Data()
  },[])

  
  
  return (
    <>
      {getChat && <LiveChat  getChat = {getChat} setChat = {setChat}/>}
      <LocationModal getLocation={locationOpen} setLocation={setLocationOpen} />
      {getLocation && <LocationModal getLocation={getLocation} setLocation={setLocation} />}

      {showLoader ? (
        <PageLoader progress={progress} />
      ) : (
        <>
          {getLayout && <Layout getLayout={getLayout} setLayout={setLayout} />}
           
          {/* ✅ CHAT BUTTON */}
          <div className="fixed bottom-5 right-5 z-[99999]">

{/* Tooltip */}
{!getChat && (
  <div className="absolute right-[75px] top-1/2 -translate-y-1/2 bg-black text-white text-xs px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap shadow-lg">
    Chat with us 👋
  </div>
)}

{/* Button */}
<button
  onClick={() => setChat(!getChat)}
  className="relative group"
>
  {/* Glow Ring */}
  <span className={`absolute inset-0 rounded-full animate-ping ${
    getChat ? "bg-red-400" : "bg-green-400"
  } opacity-30`}></span>

  {/* Notification Dot */}
  

  {/* Main Button */}
  <div
    className={`w-[65px] h-[65px] cursor-pointer rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-90 group-hover:scale-110 ${
      getChat
        ? "bg-gradient-to-r from-red-500 cursor-pointer to-red-700 rotate-180"
        : "bg-gradient-to-r cursor-pointer from-green-500 to-emerald-700"
    }`}
  >
    {getChat ? (
      <RxCross1 className="text-white text-[24px]" />
    ) : (
      <BsChatDotsFill className="text-white text-[24px]" />
    )}
  </div>

  {/* Ripple Border */}
  <span className={`absolute inset-0 rounded-full border-2 ${
    getChat ? "border-red-300" : "border-green-300"
  } animate-pulse`}></span>
</button>
</div>

<div className="w-full mt-[5%] px-4 py-2 sm: ">

  <div className="flex items-center text-[14px]">

    <h4 className="font-semibold whitespace-nowrap">
      Deliver to :
    </h4>

    <div
      className="flex items-center cursor-pointer group ml-2 min-w-0"
      onClick={() => setLocation(!getLocation)}
    >
      <p className="text-[14px]  line-clamp-1">
        <span className="underline mx-1 font-medium text-yellow-200">
          {getAddresses?.pincode}
        </span>

        {getAddresses?.length === 0
          ? "Select Your Address"
          : getAddresses?.address}
      </p>

      <IoChevronDown className="ml-2  text-[16px] transition-transform duration-300 group-hover:rotate-180 shrink-0" />
    </div>

  </div>
</div>
   <div>
    <div className='flex justify-between p-2 mt-2'>
       
         {GetTopCat.map((items,index)=>{
            return(
             
               <div key={index} className='check'>
               <p onClick={()=>Router.push(`/Products/top-products/${items.slug}`)} className={`   text-[#181918] cursor-pointer  ${index===0? ' border-b-4 border-solid border-[#237f07] rounded' : ''}`}>{items.CategoryName}</p>
               </div>
             
            )
         })}
          
      

    </div>
   </div>

          {/* ✅ SLIDER */}
          <div className=" mb-2 relative">
            <Responsive />
            <div className="overflow-x-hidden">
              
            </div>
          </div>

          {/* ✅ FEATURED */}
          <div>
            <div className="text-center relative uppercase text-[15px] font-bold mb-4">
              Featured Categories
              <div className="absolute h-[2px] rounded-full bg-[#e21056] w-[100px] left-1/2 -translate-x-1/2"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 px-2 md:px-4">
              {getFeature.length >= 1 ? (
                getFeature.map((items, index) => (
                  <Link key={index} href={`/featured-category/${items.slug}`}>
                    
                    <div className="group cursor-pointer bg-white border border-[#959595] rounded-xl hover:shadow-xl transition overflow-hidden">
                      
                      <div className="flex items-center justify-center bg-gray-50 overflow-hidden relative">
                        
                        <img
                          src={getPath + items.CategoryImage}
                          alt={items.CategoryName}
                          className="object-cover h-[140px] sm:h-[180px] md:h-[200px] w-full transform group-hover:scale-110 transition duration-300"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                      </div>

                      <div className="py-2 px-2 text-center">
                        <p className="text-[12px] md:text-[13px] font-semibold text-gray-700  group-hover:text-[#157b0c] uppercase">
                          {items.CategoryName}
                        </p>
                      </div>

                    </div>

                  </Link>
                ))
              ) : (
                <div className="col-span-6 text-center py-10 text-gray-400">
                  Loading categories...
                </div>
              )}
            </div>
          </div>

          {/* ✅ SIZE SECTION */}
          <div className="text-center mt-4 relative uppercase text-[18px] font-bold mb-4">
            shop your size
            <div className="absolute h-[2px] rounded-full cursor-pointer bg-[#1aa408] w-[100px] left-1/2 -translate-x-1/2"></div>

            <div className='grid grid-cols-12 gap-4 mx-7 mt-6'>
               {getTshirt.map((items,index)=>{
                  return(
                      <div
        key={index}
        className=''
      >
          <img onClick={()=>Router.push(`/Product/t-shirt/${items.slug}`)} src={paths+items.CategoryImage} alt="no image " className='h-[100px] w-[100px] rounded-full cursor-pointer' />
         
      </div>
                  )
               })}
            
     
    
  
</div>
          </div>

          <div className="overflow-x-hidden">
            <BannerSlider />
          </div>

          {/* ✅ TABS */}
          <div>
            <TabData />
          </div>

        </>
      )}
    </>
  );
}
