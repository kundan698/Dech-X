'use client'
import React, { useContext, useEffect, useState } from 'react'

import { FiPlus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { TbTruckDelivery } from "react-icons/tb";
import toast, { Toaster } from 'react-hot-toast';
/* import SizeModal from '../Modal/Location/SizeChart/SizeModal'; */
/* import StoresModal from '../Modal/StoresShop/StoresModal';
import Accourdion from '../Faq'; */
 import { useParams } from 'next/navigation';
import axios from 'axios';
import Accourdion from '@/app/Faq';
import SizeModal from '@/app/Modal/Location/SizeChart/SizeModal';
import StoresModal from '@/app/Modal/StoresShop/StoresModal';
import { SnitchContext } from '@/app/ContextApi/Context';
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import confetti from 'canvas-confetti';
import User from '@/app/Modal/UserModal/User';

 export default function page() {

   

  /* Context progaming */
    const [getDirect,setDirect] = useState(false)

    const {getLoginToken} = useContext(SnitchContext)

    useEffect(()=>{
       if(getLoginToken=='' || getLoginToken==null || getLoginToken==undefined){

          setDirect(true)

       }
    },[getDirect])
    

  /* Close */


  /* FAQ Section Data */





  /* FAQ closed  */

  const [getShop, setShop] = useState(false)
  const [getChart, setChart] = useState(false)

  let Params = useParams()
  let id = Params.id
  const [getItem, setItem] = useState([]);
  const [getGallery, setGallery] = useState("");   // clicked image
  const [getImage, setImage] = useState("");       // main image
  let playSounds = ()=>{
      let sound = new Audio('/Sounds/success-340660.mp3');
      sound.volume = 0.5;

      sound.play().catch((err)=>console.log(err));
      console.log('sound played', sound);

      let Fade
  }

  
      let Confettin = () => {
              confetti({
              particleCount: 3000,
             spread: 80,
             origin: { y: 0.6 , x:0.5},
            shapes: ["circle"],
            colors: ["#ff4d6d", "#ffb703", "#8ecae6", "#b5179e", "#06d6a0", "#118ab2", "#073b4c", "#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#073b4c", "#ffd166", "#ef476f", "#06d6a0"]
         });
          }
  

    let [getPath,setPath] = useState('')
  let viewProduct = () => {
    axios.get(`http://localhost:4444/websites/feature-product/find-products-feature`)
      .then((ress) => {
        return ress.data
      })
      .then((finalResult) => {
        if (finalResult.status == 200) {
          setItem(finalResult.data)
          setImage(finalResult.data[0].ProductGallery[0]);
          console.log(getItem, 'get items', getItem.length)
          setPath(finalResult.path)
        }
      })
  }

  useEffect(() => {
    viewProduct()
  }, [id])

  let FilterData = getItem.filter((items) => items._id == id)
  console.log(FilterData, 'filter data')
  console.log('filter data', FilterData, getItem)

  


  return (
    <>
      {getDirect ? <User/> : ''}
      {getShop ? <StoresModal getShop={getShop} setShop={setShop} /> : ''}
      {getChart ? <SizeModal getChart={getChart} setChart={setChart} /> : ''}


      return(
      {FilterData.length >= 1 ? 

        FilterData.map((items, index) => {
          return (
            <>

              <ProductDatas items={items} key={index} setGallery={setGallery} getGallery={getGallery} getImage={getImage} getPath={getPath} setImage={setImage} playSounds={playSounds} Confettin={Confettin} />

            </>
          )
        })

        :

        <>

          <div className='fixed top-[60%] left-[55%] shadow-[0px_0px_10px_2px_#ccc] rounded-full bg-white p-1 h-[40px] w-[40px] z-[9999] '>

            <div
              className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-[#f37a47] border-r-transparent align-[-0.125em] mt-1 mx-1   motion-reduce:animate-[spin_0.1s_linear_infinite]"
              role="status">
              <span
                className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap  !border-0 !p-0 ![clip:rect(0,0,0,0)]"
              >Loading...</span>
            </div>

          </div>

        </>
      }

      )
      <Toaster
        position="bottom-center bottom-[50%]"
        reverseOrder={false}
      />


    </>
  )
}

let ProductDatas = ({ items, getImage, setImage, getPath, getGallery, setGallery , playSounds, Confettin}) => {
  const { Cart, setCart } = useContext(SnitchContext)
  let checkProduct = Cart.filter((ele) => ele.id == items._id)
  let [getQuantity, setQuantity] = useState(checkProduct.length == 0 ? 1 : checkProduct[0].QTY)
  let CartData = function () {

    if (checkProduct.length == 0) {
      let obj = {
        QTY: getQuantity,
        ProductName: items.ProductName,
        Description: items.Description,
        Ratting: items.Ratting,
        Price: items.ProductPrice,
        MRP: items.MRP,
        Stock: items.Stock,
        sponsored: items.sponsored,
        brands: items.brands,
        color: items.color,
        size: items.size,
        Discount: items.Discount,
        ProductImage: getPath+items.ProductImage,
        Quantity: items.Quantity,
        Status: items.Status,
        id: items._id
      }
      setCart([...Cart, obj])
      toast('Item Added to Cart Successfully',
        playSounds(),
        Confettin(),

  {
    icon: '👏',
    style: {
      borderRadius: '10px',
      background: '#333',
      color: '#fff',
      width: '350px',
    },
  }
);
    }


  }
 /*  useEffect(() => {
    if (checkProduct.length == 1) {
      if (getQuantity > 1) {
        let filterProducts = Cart.filter((value) => {
          if (value.id == items._id) {
            value['QTY'] = getQuantity
          }
          return value

        })
        setCart(filterProducts)
      }

    }
    else {
      let Filters = Cart.filter((ids) => ids.id !== items._id)
      setCart(Filters)
    }
  }, [getQuantity]) */

  useEffect(() => {
  // Item available hai cart me
  if (checkProduct.length === 1) {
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

  const [getChart, setChart] = useState(false)

  /* FAQ Section Data */

  const faqs = [
    {
      id: '1',
      question: 'details',
      answer: (
        <>
          <div>
            <p className='text-[14px] mx-3  text-[#171717]'>Ribbed beige T-shirt crafted from a premium blend of 96% Polyester and 4% Elastane, offering a soft texture and a comfortable fit. The polo collar and half sleeves add a touch of sophistication, making it a versatile choice for casual and semi-formal occasions.</p>

            <h4 className='font-semibold text-[14px] mx-3'>Size & Fit</h4>
            <p className='text-[14px] mx-3 '>Fit - Regular Fit</p>
            <p className='text-[14px] mx-3  mb-2'>Size - Model Is Wearing Size M</p>

            <h4 className='font-semibold text-[14px] mx-4'>Wash care</h4>
            <p className='text-[14px] mx-4'>Wash care</p>
            <p className='text-[14px] mx-4'>Textured</p>
            <p className='text-[14px] mx-4'>Polo</p>
            <p className='text-[14px] mx-4'>Poly Blend </p>
            <p className='text-[14px] mx-4 mb-2'>Half Sleeve </p>
            <p className='text-[14px] mx-4 '>SKU: 4MST2761-02 </p>




          </div>
        </>
      )
    },
    {
      id: '2',
      question: "review",
      answer: (
        <>
          <div>
            {/* <div className='flex justify-center items-center gap-5'>
                             {ReviewData.map((items,index)=>{
                                 return(
                                   < >
                                    <div>
                                       <h5 >{items.style}</h5>
                                    </div>
                                   
                                   </>
                                 )
                             })}
                            
                         </div> */}
          </div>
        </>
      ),
    },
    {
      id: '3',
      question: "delivery",
      answer: (
        <>
          <div>
            <p className='text-[14px] mx-3 p-2'>Ribbed beige T-shirt crafted from a premium blend of 96% Polyester and 4% Elastane, offering a soft texture and a comfortable fit. The polo collar and half sleeves add a touch of sophistication, making it a versatile choice for casual and semi-formal occasions.</p>

            <h4 className='font-bold'>Size & Fit</h4>
            <p className='text-[14px] mx-3 p-2'>Fit - Regular Fit</p>
            <p className='text-[14px] mx-3 p-2 mb-4'>Size - Model Is Wearing Size M</p>

            <h4 className='font-bold'>Wash care</h4>
            <p className='text-[14px] mx-3 p-2'>Wash care</p>
            <p className='text-[14px] mx-3 p-2'>Textured</p>
            <p className='text-[14px] mx-3 p-2'>Polo</p>
            <p className='text-[14px] mx-3 p-2'>Poly Blend </p>
            <p className='text-[14px] mx-3 p-2 mb-2'>Half Sleeve </p>
            <p className='text-[14px] mx-3 p-2 '>SKU: 4MST2761-02 </p>




          </div>
        </>
      ),
    },
    {
      id: '4',
      question: "return",
      answer: (
        <>
          <div>
            <p className='text-[14px] mx-3 p-2'>Ribbed beige T-shirt crafted from a premium blend of 96% Polyester and 4% Elastane, offering a soft texture and a comfortable fit. The polo collar and half sleeves add a touch of sophistication, making it a versatile choice for casual and semi-formal occasions.</p>

            <h4 className='font-bold'>Size & Fit</h4>
            <p className='text-[14px] mx-3 p-2'>Fit - Regular Fit</p>
            <p className='text-[14px] mx-3 p-2 mb-4'>Size - Model Is Wearing Size M</p>

            <h4 className='font-bold'>Wash care</h4>
            <p className='text-[14px] mx-3 p-2'>Wash care</p>
            <p className='text-[14px] mx-3 p-2'>Textured</p>
            <p className='text-[14px] mx-3 p-2'>Polo</p>
            <p className='text-[14px] mx-3 p-2'>Poly Blend </p>
            <p className='text-[14px] mx-3 p-2 mb-2'>Half Sleeve </p>
            <p className='text-[14px] mx-3 p-2 '>SKU: 4MST2761-02 </p>




          </div>
        </>
      ),
    },
  ];


  const SizeChart = [
    { id: 'tab1', size: 's' },
    { id: 'tab2', size: 'm' },
    { id: 'tab3', size: 'l' },
    { id: 'tab4', size: 'xl' },
    { id: 'tab5', size: 'xxl' },
  ]

  /*  const ReviewData = [
{style:'style review', id:'tabs1'},
{style:'Category review', id:'tabs2'},
] */
  const AccordionData = [
    { id: 'tab1', accrdionName: 'details' },
    { id: 'tab2', accrdionName: 'review' },
    { id: 'tab3', accrdionName: 'delivery' },
    { id: 'tab4', accrdionName: 'returns' },




  ]
  const AccoudionTabs = {

    tab1: (
      <>

        <div>
          <p className='text-[14px] mx-3 p-2'>Ribbed beige T-shirt crafted from a premium blend of 96% Polyester and 4% Elastane, offering a soft texture and a comfortable fit. The polo collar and half sleeves add a touch of sophistication, making it a versatile choice for casual and semi-formal occasions.</p>

          <h4 className='font-bold'>Size & Fit</h4>
          <p className='text-[14px] mx-3 p-2'>Fit - Regular Fit</p>
          <p className='text-[14px] mx-3 p-2 mb-4'>Size - Model Is Wearing Size M</p>

          <h4 className='font-bold'>Wash care</h4>
          <p className='text-[14px] mx-3 p-2'>Wash care</p>
          <p className='text-[14px] mx-3 p-2'>Textured</p>
          <p className='text-[14px] mx-3 p-2'>Polo</p>
          <p className='text-[14px] mx-3 p-2'>Poly Blend </p>
          <p className='text-[14px] mx-3 p-2 mb-2'>Half Sleeve </p>
          <p className='text-[14px] mx-3 p-2 '>SKU: 4MST2761-02 </p>




        </div>

      </>
    ),
    tab2: (
      <>

        <div>
          <p className='text-[14px] mx-3 p-2'>Ribbed beige T-shirt crafted from a premium blend of 96% Polyester and 4% Elastane, offering a soft texture and a comfortable fit. The polo collar and half sleeves add a touch of sophistication, making it a versatile choice for casual and semi-formal occasions.</p>

          <h4 className='font-bold'>Size & Fit</h4>
          <p className='text-[14px] mx-3 p-2'>Fit - Regular Fit</p>
          <p className='text-[14px] mx-3 p-2 mb-4'>Size - Model Is Wearing Size M</p>

          <h4 className='font-bold'>Wash care</h4>
          <p className='text-[14px] mx-3 p-2'>Wash care</p>
          <p className='text-[14px] mx-3 p-2'>Textured</p>
          <p className='text-[14px] mx-3 p-2'>Polo</p>
          <p className='text-[14px] mx-3 p-2'>Poly Blend </p>
          <p className='text-[14px] mx-3 p-2 mb-2'>Half Sleeve </p>
          <p className='text-[14px] mx-3 p-2 '>SKU: 4MST2761-02 </p>




        </div>

      </>
    ),

  }


  const [getOpen, setOpen] = useState(-1)
  const showAns = (index) => {
    console.log(index)
    setOpen(index)
  }
  const [getSize, setSize] = useState(null)



  /* FAQ closed  */

  const [getShop, setShop] = useState(false)
  return (
    <>

        {getShop ? <StoresModal getShop={getShop} setShop={setShop} /> : ''}
      {getChart ? <SizeModal getChart={getChart} setChart={setChart} /> : ''}

      <div className='grid grid-cols-2 mt-[7%]'>
        <div className='flex gap-3'>

          {/* LEFT side – Thumbnails */}
          <div>
            {items?.ProductGallery?.map((img) => {
              return (
                <div className=' mb-2 mx-2 rounded' key={img}>
                  <img
                    onClick={() => {
                      setGallery(img);
                      setImage(img);  // clicked image becomes main image
                    }}
                    src={`http://localhost:4444/Uploads-Image/feature-product-image/${img}`}
                    className={`${getImage === img
                      ? "h-[150px] w-[150px] rounded border-2 shadow-lg border-solid border-[#064312]"
                      : "h-[150px] w-[150px]"
                      }`}
                    alt=""
                  />
                </div>
              );
            })}
          </div>

          {/* RIGHT side – Main Image */}
          <div className=''>
            <img
              src={`http://localhost:4444/Uploads-Image/feature-product-image/${getImage}`}
              className='h-full w-full'
              alt=""
            />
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
              <div className='flex w-[70px] bg-[#064312] justify-center items-center text-white'>
                <h5>5.0</h5>
              </div>
              <div>
                <h5 className='hover:underline'>1 Rating and 1 Review</h5>
              </div>
            </div>


            <div>
              <h5 className='text-center p-3 uppercase font-bold'>Colors</h5>
              <div className='flex gap-1 justify-center'>

                <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-02_1.jpg?v=1759163608&quality=80" alt="" className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]' />
                <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-06_1.jpg?v=1759163614&quality=80" alt="" className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]' />
                <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4mst2761-01_1.jpg?v=1759163604&quality=80" alt="" className='h-[100px] w-[80px] hover:border-1 border-solid border-[#ccc]' />

              </div>

              <div className='flex justify-evenly items-center mb-4'>
                <h5 className='text-center p-3 uppercase font-bold'>sizes

                </h5>
                <h5 onClick={() => setChart(!getChart)} className=' hover:bg-[#efebfd] mx-4 p-1 uppercase underline'>size chart</h5>
              </div>

              <div className='flex gap-4 justify-center mb-2 mx-auto max-w-[300px]'>
                {SizeChart.map((sizes, index) => {
                  return (
                    <h4 onClick={() => setSize(sizes.id)} key={index} className={`${getSize == sizes.id ? 'border-1 bg-[#064312] text-white w-[100px] border-solid border-[#121212] text-center uppercase' : 'border-1 w-[100px] border-solid border-[#14832a] text-center uppercase'}`}>{sizes.size}</h4>
                  )
                })}

              </div>

              <div className='flex gap-4 items-center justify-center mx-auto max-w-[300px]'>
                <TbTruckDelivery className='text-[#f86a36]' />
                <p className='text-[12px]'>FREE 1-2 day delivery on 5k+ pincodes</p>


              </div>

              {/*  <div className="button-bg mt-3  p-0.5 hover:scale-105 transition duration-300 active:scale-100">
                        <button onClick={CartData}  type='button' className="px-8 text-[20px] table  mx-auto py-2.5 text-center uppercase cursor-pointer text-white rounded-full font-medium ">
                         add to bag
                       </button>
                        </div> */}
              <div>
                {checkProduct.length == 0 ?
                  <button type='button' onClick={CartData} className='bg-[#064312] table mx-auto w-[400px] mt-4 rounded-[4px] text-white text-center p-4 cursor-pointer'>Add Cart</button>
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



            <div>
              {faqs.map((ele, index) => {
                return (
                  <>
                    <Accourdion ele={ele} onClick={() => showAns(index)} isOpen={getOpen === index} />
                  </>
                )
              })}
            </div>

            <div className='flex justify-between p-2 mt-6'>
              <h5 type='button' onClick={() => setShop(!getShop)} className='uppercase p-2 text-[14px]'>shop from near by stores</h5>
              <button type='button' onClick={() => setShop(!getShop)} className='uppercase p-2 underline text-[14px]'>check availability</button>
            </div>

          </div>
          <div className='basis-[20%] '>

          </div>
        </div>
      </div>

    </>
  )
}