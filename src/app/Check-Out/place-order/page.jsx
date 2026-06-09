'use client'
import { SnitchContext } from '@/app/ContextApi/Context';
import AcceptModal from '@/app/Modal/Accept/AcceptModal';
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { FaCheck } from "react-icons/fa6";
import { MdMyLocation } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { IoMdArrowBack } from "react-icons/io";
import { useRouter } from 'next/navigation';




export default function page() {

  let [getUser, setUser] = useState([])
  let findUser = ()=>{
       axios.get(`http://localhost:4444/websites/user-authentication/find-user`)
       .then((ress)=>{
            return ress.data
       })
       .then((finalRess)=>{
            if(finalRess.status==1){
                setUser(finalRess.data)
            }
       })
  }
  useEffect(()=>{
      findUser()
  },[getUser])

  let AddressAdd = [
    { name: "Kundan Kumar", phone: "9693627042", address: "123 Main Street, City, State, ZIP" },
    { name: "Rahul Sharma", phone: "9693627043", address: "456 Elm Street, City, State, ZIP" },
    { name: "Anita Singh", phone: "9693627044", address: "789 Oak Avenue, City, State, ZIP" },

  ]
  const { getAddresses,Cart,setCart } = useContext(SnitchContext)

  let [getOpenAddress, setOpenAddress] = useState(false)
  let [getNewAdd, setNewAdd] = useState(false)

  let initialState = { name: '', mobile: '', pincode: '', locality: '', address: '', district: '', state: '', landmark: '', altername: '', status:1 }
  let [getdata, setdata] = useState(initialState)
  let changeData = (e)=>{
   /*  if(name=='mobile'){
       let isValid = value.replace(/[^0-9]/g, "")
       if(isValid.length>=10){
          isValid = isValid.slice(0,9)
       }
       setdata({...getdata, mobile: isValid})
       return
    }
      if(name=='altername'){
         let isAlt = value.replace(/[^0-9]/g, '')
         if(isAlt.length>=10){
            isAlt = isAlt.slice(0,9)
         }
         setdata({...getdata, altername:isAlt})
         return
      } */
      let {name,value} = e.target
      setdata({...getdata, [name] : value})
  }

  let [getFormError,setFormError] = useState({})

  let onSubmitData = (e)=>{
     e.preventDefault()
     setFormError(validate(getdata))
     console.log(getdata)

  }

  useEffect(()=>{
      if(Object.keys(getFormError).length==0){
          console.log(getFormError)
      }
  },[getFormError])

  let validate = (values)=>{
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
       let error = {}
       if(!values.name){
        error.name= 'name is required.'
       }
       if(!values.mobile){
          error.mobile = 'mobile is required'
       }
       if(!values.landmark){
          error.landmark = 'landmark is required'
       }
       if(!values.pincode){
         error.pincode = 'pincode is required'
       }
       if(!values.locality){
         error.locality = 'locality is required'
       }
       if(!values.address){
          error.address = 'address is required'
       }
       if(!values.state){
         error.state = 'state is required'
       }
       if(!values.district){
          error.district = 'district is required'
       }
       return error
  }

  let [getDeliver,setDeliver] = useState(false)
  let [getPlaced,setPlaced] = useState(false)
  let [getGST, setGST] = useState(false)
  let [getAccept,setAccept] = useState(false)
  let Router = useRouter()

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
        {getAccept ? <AcceptModal getAccept={getAccept} setAccept={setAccept}/>  :''}

        {getGST ? 

         <div>
          <div className='bg-[rgba(0,0,0,0.5)] w-full h-full fixed z-[999] ' onClick={()=>setGST(!getGST)}>

        </div>
         <div className='bg-white p-4  fixed  w-[500px] left-[35%] rounded top-[20%] z-[9999]'>
           <p className='' onClick={()=>setGST(!getGST)}><RxCross1  className='absolute right-[-40px] text-white cursor-pointer top-[5px] text-[25px]  z-[9999]'/></p>


            <div>
              <h4 className='font-bold text-center p-2'>Not eligible for GST Invoice</h4>
               <p className='text-center p-2 mt-2 mb-3'>There are some products (including donation, freebies and exchange, if any) in this order that are not eligible for a GST invoice. All products should be able to claim a GST invoice to avail this benefit.</p>
                 <button onClick={()=>setGST(!getGST)} type='button' className='bg-[#19840d] uppercase text-center text-white cursor-pointer p-3 table mx-auto w-[200px]'>okay, got it</button>
            </div>

         </div>
        </div>
         
         :

         ''
        }
      <div>
        <div className='bg-[#f1f3f6] p-3 '>
           <div className='flex gap-6  items-center'>
           <button onClick={()=>Router.push('/Check-Out/checkout')} className='text-xl font-bold text-center mt-[5%] cursor-pointer'><IoMdArrowBack title='back'/>
           </button>
           <h1 className='text-3xl font-semibold text-[18px] mt-[5.5%]'>Place Your Order</h1>
           
           </div>
          <div className='grid grid-cols-[70%_auto] gap-10 p-4 '>
              
            <div>
              {getUser.length>=1 ? 

               getUser.map((items,index)=>{
                  return(
                      <div key={index} className=' bg-[#fff] mb-3 flex justify-between items-center p-4 rounded shadow-lg border-1 border-solid border-[#ccc]'>
                <div className='flex gap-2 justify-between items-center '>
                  <div className='flex gap-2 items-center'>
                    <p className='bg-[#278d18] p-1 text-white w-[25px] text-center rounded-full h-[30px] w-[30px]'>1</p>
                    <button>Login</button>
                    <FaCheck className='text-[#278d18]' />
                  </div>

                  <div>
                    <p className='w-[200px]'>+91-{items.PHONE}</p>
                  </div>

                  <div className=' mx-[60%] '>
                    <button type='button' onClick={()=>Router.push('/login')} className='border-1 p-2 uppercase text-[#278d18] cursor-pointer rounded shadow-2xl w-[200px] border-solid border-[#ccc] '>Change</button>
                  </div>
                    


                </div>



              </div>
                  )
               })

               :

               'please wait...'
              }

              {!getPlaced ? 
              
               <>
                <div className='bg-white border-1 border-solid border-[#ccc]'>

                <div className=' bg-[#27660c]  flex gap-5 items-center p-2 shadow-lg border-1 border-solid border-[#ccc] '>
                  <p className='bg-[#088a08] rounded-full h-[30px] w-[30px] mx-3 p-1  w-[25px] text-center  text-white'>2</p>

                  <h1 className='uppercase text-white font-semibold space'>Delivery Address</h1>

                </div>

                {getUser.map((items, index) => {
  return (
    <div
      key={index}
      className={`p-2 border-b border-[#ccc] m-6   cursor-pointer ${
        getDeliver ? "bg-[#f2f4ff]" : "bg-[#ffffff]"
      }`}
      onClick={() => setDeliver(true)}
    >
      <div>
        <div className="flex gap-4">
        <div className="flex gap-10">
  <div className="inline-flex items-center">
    <label
      className="relative flex cursor-pointer items-center rounded-full p-3"
      
      data-ripple-dark="true"
    >
      <input
        checked={getDeliver} readOnly
        name="ripple"
        type="radio"
        className="before:content[''] peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-[#16751c] checked:border-slate-400 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-slate-400 before:opacity-0 before:transition-opacity hover:before:opacity-10"
        id="on"
      />
      <span className="absolute bg-[#417406] w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
    </label>
    <label
      className="text-slate-600 cursor-pointer text-sm"
      
    >
     
    </label>
  </div>
 
        </div>
          <p className="font-bold">{items.USERNAME} | <span className='font-normal mt-5 '>{getAddresses.address}</span></p>
          <p>{items.PHONE}</p>
        </div>

       

        <div className='mb-5'>
         

          {getDeliver && (
            <div className="flex gap-4 ">
              <button   onClick={() => setPlaced(true)} type='button' className="group text-white px-8 py-2.5 bg-[#318436fd] border-1 border-solid border-[#2c730d] cursor-pointer active:scale-95 transition duration-300 p-4 mt-[20px] w-[200px] shadow-lg hover:bg-green-600">
                            <p className="relative h-[30px] overflow-hidden">
                              <span className="block transition-transform duration-300 group-hover:-translate-y-full uppercase mt-1 text-[#ffffff]">Deliver Here</span>
                              <span className="absolute w-full top-full  left-1/2 -translate-x-1/2 block transition-transform duration-300 text-white group-hover:translate-y-[-100%]">Address</span>
                            </p>
                          </button>


                          <button   onClick={(e) => {
    e.stopPropagation();
    setDeliver(false);
  }} type='button' className="group px-8 py-2.5 bg-[rgba(255,255,255,0.5)] border-1 border-solid border-[#2c730d] cursor-pointer active:scale-95 transition duration-300 p-4 mt-[20px] w-[200px] shadow-lg hover:bg-[#3f8c1e]">
                            <p className="relative h-[30px] overflow-hidden">
                              <span className="block transition-transform duration-300 group-hover:-translate-y-full uppercase mt-1 text-[#3f8c1e]">Cancel</span>
                              <span className="absolute w-full top-full  left-1/2 -translate-x-1/2 block transition-transform duration-300 text-white group-hover:translate-y-[-100%]">Remove</span>
                            </p>
                          </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
})}

                <div className=''>
                  <p className=' p-4  text-[#27660c] font-semibold cursor-pointer' onClick={() => setOpenAddress(!getOpenAddress)}>{getOpenAddress ? "Hide address ▲" : "View all 5 address ▼"}</p>
                  {getOpenAddress && (
                    <div className="mt-4 p-2">
                      {getUser.map((items, index) => (
                        <div key={index} className='p-2 bg-[#ffffff] border-b-1 border-solid border-[#ccc]  overflow-hidden mb-2 transition-all duration-700 ease-in-out'>
                          <div>
                            <div className='flex gap-3 '>
                              <input type="radio" />
                              <p className='font-bold '>{items.USERNAME}</p>

                              <p>{items.PHONE}</p>
                             


                            </div>

                            <div>
                              <p className='mx-7 text-[14px] '>{getAddresses.address}</p>

                            </div>


                          </div>


                        </div>
                      ))}
                    </div>
                  )}




                </div>

                </div>
               
               </>

               :

               <>

                 <div>
                    <div className=' mt-2 border-1 border-solid border-[#ccc] bg-[white] p-2 rounded'>
                      <div className='flex items-center gap-3  '>
                        <h4 className='bg-[#1b680b] text-white p-1 w-[30px] h-[30px] rounded-full text-center mx-3'>2</h4>
                         <h5 className='uppercase font-semibold space'>delivery address</h5>
                          <FaCheck className='text-[#278d18]' />


                      </div>
                       <h4 className=' text-[14px] mx-6 p-4'>{getAddresses.address}</h4>

                    </div>
                  <div>
                     <div className='bg-[#2c780b] rounded-t p-2 flex gap-4 items-center mt-2'>
                       <h4 className='bg-[#3baa0b] text-white p-1 rounded-full text-center w-[30px] h-[30px] mx-3'>3</h4>

                         <h5 className='uppercase text-white'>order summary</h5>
                   </div>
                    <div className='bg-white p-4 rounded-b border-1 border-solid border-[#ccc]'>
                        {Cart.map((items,index)=>{
                           return(
                             <>
                              <div>
                                 <div className='flex border-1 border-solid border-[#288008] justify-between items-center p-2 m-2 rounded'>
                                     <div>
                                        <img src={items.ProductImage} alt=""  className='h-[100px] w-[100px] rounded mb-3'/>
                                     </div>
                                     <div>
                                       <p>{items.ProductName}</p>
                                     </div>
                                 </div>
                              </div>
                             </>
                           )
                        })}
                    </div>
                  </div>
                 </div>

                 <button
  onClick={(e) => {
    e.stopPropagation();
    setPlaced(false);
  }}
  className="p-2 underline bg-[#f5187f] uppercase cursor-pointer mb-3 w-[100px] text-center rounded text-white mx-4 mt-4"
>
  Back
</button>
 
               
               </>


              }
             
              
              <div className='  mt-3'>
                  {getPlaced ? 

                   ''

                   :

                    <div onClick={() => setNewAdd(!getNewAdd)} className='flex  cursor-pointer text-[18px] text-[#27660c] gap-5 items-center'>

                  <div>
                    {!getNewAdd ?
                      <>
                        <div className='flex gap-5 items-center bg-white p-2 mb-2 w-[910px]  border-1 border-solid border-[#ccc] shadow-2xl'>

                          <h5 >+</h5>
                          <p>Add a new address</p>
                        </div>

                      </>
                      :

                      <>


                      </>
                    }
                  </div>
                </div>


                  }
               


                {getNewAdd && (
                  <div className={` mt-3 overflow-hidden  transition-all duration-700 ease-in-out ${getNewAdd ? 'max-h-[1000px]' : 'max-h-0'}`}>
                      {getPlaced ? 
                        

                        <>
                        
                        
                        </>

                        :


                         <>
                         
                           <div className='bg-[#f5faff] p-4'>
                      <form action="" onSubmit={onSubmitData}>
                        <div>
                          <div className='flex gap-4 items-center mt-[10px] '>
                            <label className="flex gap-3 items-center cursor-pointer">
                              <input name='status' type="checkbox" checked className="hidden peer" />
                              <span className="w-5 h-5 border border-[#27660c] rounded-full flex items-center justify-center peer-checked:after:content-[''] peer-checked:after:w-2.5 peer-checked:after:h-2.5 peer-checked:after:bg-[#27660c] peer-checked:border-[#27660c] text-[18px] text-[#27660c] uppercase peer-checked:after:rounded-full peer-checked:after:absolute"></span>
                              <span className=" select-none uppercase
                text-[18px] text-[#27660c] ">Add a new address</span>
                            </label>

                          </div>
                        </div>

                        <div className='flex  p-1 mt-2 w-[300px] items-center bg-[#27660c] rounded'>
                          <MdMyLocation className='mx-4 text-white text-[20px]' />
                          <button className='bg-[#27660c] text-center text-white p-3 rounded text-[18px]'>Use my current location</button>


                        </div>



                        <div className='flex flex-wrap gap-5 mt-[20px]'>

                          <div className="  items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">


                            <input onChange={changeData} name='name' value={getdata.name} className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Name" />

                            <p className='text-red-500 text-[12px]'>{getFormError.name}</p>

                          </div>
                          <div className="  items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">
                            <input onChange={changeData} name='mobile' value={getdata.mobile} className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="phone" placeholder="10- digit mobile number" />
                            <p className='text-red-500 text-[12px]'>{getFormError.mobile}</p>

                          </div>

                          <div className="  items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">
                            <input onChange={changeData} name='pincode' value={getdata.pincode}  className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Pincode" />
                            <p className='text-red-500 text-[12px]'>{getFormError.pincode}</p>

                          </div>
                          <div className=" items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">
                            <input onChange={changeData} value={getdata.locality} name='locality' className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Locality" />
                            <p className='text-red-500 text-[12px]'>{getFormError.locality}</p>

                          </div>


                          <div className=" items-center text-sm bg-white h-[100px]  border pl-2 rounded border-gray-500/30 ">
                            <textarea onChange={changeData} name='address' value={getdata.address} className="px-2 resize-none w-[610px] p-2  outline-none text-gray-500 bg-transparent" type="text" placeholder="Address (Area and Street)" />
                            <p className='text-red-500 text-[12px]'>{getFormError.address}</p>

                          </div>

                          <div className=" items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">


                            <input onChange={changeData} name='disctrict' value={getdata.district} className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="City/disctrict/Town" />
                            <p className='text-red-500 text-[12px]'>{getFormError.district}</p>

                          </div>
                          <div className="flex  items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">
                            <select  name='landmark' className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="email" placeholder="" >
                              <option value="">State</option>
                              <option value="">Sikkim</option>
                            </select>


                          </div>

                          <div className=" items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">


                            <input onChange={changeData} name='landmark' value={getdata.landmark} className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Landmark(Optional" />
                            

                          </div>

                          <div className=" items-center text-sm bg-white h-12 border pl-2 rounded border-gray-500/30 w-[300px] max-w-md">


                            <input onChange={changeData} name='altername' value={getdata.altername} className="px-2 w-full h-full outline-none text-gray-500 bg-transparent" type="text" placeholder="Alternamte phone(optional)" />
                           

                          </div>


                        </div>
                        <div>
                          <p className='text-[14px]  p-4'>Addres Type</p>

                          <div className='flex gap-9 items-center'>
                            <div className='flex gap-5 items-center'>
                            <label className="flex gap-3 items-center cursor-pointer" />
                            <input onChange={changeData} name='status' value={getdata.status} type="checkbox" checked = {getdata.status==1 ?  true : ''} className="hidden peer" />
                            <span className="w-5 h-5 border border-[#27660c] rounded-full flex items-center justify-center peer-checked:after:content-[''] peer-checked:after:w-2.5 peer-checked:after:h-2.5 peer-checked:after:bg-[#27660c] peer-checked:border-[#27660c] text-[18px] text-[#27660c] uppercase peer-checked:after:rounded-full peer-checked:after:absolute"></span>
                            <span className=" select-none 
                text-[18px]">Cash on delivery</span>

                          </div>
                           <div className='flex gap-5 items-center'>
                            <label className="flex gap-3 items-center cursor-pointer" />
                            <input onChange={changeData} name='status' value={getdata.status} type="checkbox" checked = {getdata.status==1 ?  true : ''} className="hidden peer" />
                            <span className="w-5 h-5 border border-[#27660c] rounded-full flex items-center justify-center peer-checked:after:content-[''] peer-checked:after:w-2.5 peer-checked:after:h-2.5 peer-checked:after:bg-[#27660c] peer-checked:border-[#27660c] text-[18px] text-[#27660c] uppercase peer-checked:after:rounded-full peer-checked:after:absolute"></span>
                            <span className=" select-none 
                text-[18px]">Rozarpay</span>

                          </div>
                          </div>

                        </div>

                        <div className='flex gap-10'>
                          <button type='submit' className="group px-8 py-2.5 bg-[#27660c]  text-white cursor-pointer active:scale-95 transition duration-300 p-4 mt-[20px] w-[300px] shadow-lg hover:bg-[#3f8c1e]">
                            <p className="relative h-[30px] overflow-hidden">
                              <span className="block transition-transform duration-300 group-hover:-translate-y-full mt-1 uppercase">Save and deliver here</span>
                              <span className="absolute w-full  top-full left-1/2 -translate-x-1/2 block transition-transform duration-300 group-hover:translate-y-[-100%]">Thats Good</span>
                            </p>
                          </button>

                          <button  onClick={() => setNewAdd(!getNewAdd)} type='button' className="group px-8 py-2.5 bg-[rgba(255,255,255,0.5)] border-1 border-solid border-[#2c730d] cursor-pointer active:scale-95 transition duration-300 p-4 mt-[20px] w-[200px] shadow-lg hover:bg-[#3f8c1e]">
                            <p className="relative h-[30px] overflow-hidden">
                              <span className="block transition-transform duration-300 group-hover:-translate-y-full uppercase mt-1 text-[#3f8c1e]">Cancel</span>
                              <span className="absolute w-full top-full  left-1/2 -translate-x-1/2 block transition-transform duration-300 text-white group-hover:translate-y-[-100%]">Remove</span>
                            </p>
                          </button>
                        </div>

                      </form>

                    </div>
                         
                         </>
                      
                      }

                   


                  </div>
                )}
              </div>

               <div className='bg-white p-2
                rounded border-1 border-solid border-[#ccc] mt-2 mb-2'>

                  <h5>GST Invoice not available <span onClick={()=>setGST(!getGST)} className='cursor-pointer text-[#2b8405]'>Details</span></h5>

               </div>

               <div className='bg-white p-2
                rounded border-1 border-solid border-[#ccc] '>

                   <div className='flex items-center justify-between gap-4'>
                      {getUser.map((items,index)=>{
                         return(
                          
                             <div key={index}>

<div  className='flex gap-4'>
                              <p>Order Confirmation email will be sent to</p>
                             <p className='font-bold  cursor-pointer'>{items.EMAIL}</p>
                             </div>
                              <button onClick={()=>setAccept(!getAccept)} type='button' className='bg-[#0a7700] cursor-pointer w-[200px] text-center text-white p-3 '>Continue</button>
                             </div>
                           
                         )
                      })}
                   </div>

               </div>

             
            </div>











            <div className='bg-white shadow-lg h-[300px] rounded border-1 border-solid border-[#ccc]'>
              <h1 className='text-2xl font-semibold p-3 border-b-1 border-solid border-[#ccc]'>Your Order</h1>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}
