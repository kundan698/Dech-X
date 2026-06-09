'use client'
import React, { useContext, useEffect, useState } from 'react'
import 'animate.css';
import { CiUser } from "react-icons/ci";
import { IoIosArrowForward } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
import { CgMail } from "react-icons/cg";
import { FaPhoneAlt } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { SnitchContext } from '@/app/ContextApi/Context';

export default function Layout({ getLayout, setLayout }) {
    const [RemovedData, setReMoved] = useState(false)
    const [getCross, setCross] = useState(false)
    const [loading, setLoading] = useState(false);
    let RemovedCross = () => {
        setTimeout(() => {
            setCross(true)
        }, 10000)
    }
    useEffect(() => {
        RemovedCross()
    }, [getCross])
    let IgnoredData = () => {
        setTimeout(() => {
            setReMoved(true)
        }, 5000)
    }
    useEffect(() => {
        IgnoredData()
    }, [RemovedData])

    const initialState = { username: '', email: '', phone: '', password: '', locations: '', otp: '' }
    const [getValue, setValue] = useState(initialState)



    const UserValue = (event) => {
        const { name, value } = event.target
        if(name==='otp'){
            let onlyNumbers = value.replace(/[^0-9]/g, "")
            if(onlyNumbers.length>=6){
                onlyNumbers = onlyNumbers.slice(0,6)
                 
            }
            setValue({...getValue, otp:onlyNumbers})
            return
        }
        if(name==='phone'){
            let onlyNumbers = value.replace(/[^0-9]/g, "")
            if(onlyNumbers.length>10){
                 onlyNumbers = onlyNumbers.slice(0,10)
            }
            setValue({...getValue, phone:onlyNumbers})
            return
        }
        setValue({ ...getValue, [name]: value })

    }

    const [getFormError, setFormError] = useState({})
    const [isSubmit, setIsSubmit] = useState(false)
    const [getOtpTrue, setOtpTrue] = useState(false)
    const SubmitUserData = (event) => {
        event.preventDefault()
        console.log(getValue)
        setFormError(validate(getValue))
        setIsSubmit(true)
        setLoading(true)
        if (getValue.email !== '' && getValue.password !== '' && getValue.phone !== '' && getValue.username !== '' && getValue.password.length == 12 && getValue.password.length !== 13 && getValue.phone.length == 10 && getValue.phone.length !== 9) {

            axios.post(`http://localhost:4444/websites/user-authentication/sign-up`, getValue)
                .then((ress) => {
                    console.log(ress.data)
                    setOtpTrue(true)
                    toast.success(ress.data.message)
                    
                })
                .catch((err) => {
                    toast.error(err)
                })
        }

    }

    /* form validation code programing */

    const isFormValid = getValue.username.trim() !== '' && getValue.email.trim() !== '' && getValue.password.trim() !== '' && getValue.phone.trim() !== '' && getValue.locations.trim() !== '' && Object.keys(getFormError).length == 0;


    /* closed */
    let FetchURL = `http://localhost:4444/websites/user-authentication/verify-otp`
    let SubmitOTP = (event) => {
        event.preventDefault()
        setFormError(validate(getValue))
        if (getValue.otp !== '' && getValue.otp.length !== 7 && getValue.otp.length !== 5) {
            axios.post(FetchURL, getValue)
                .then((ress) => {
                    if (ress.data.status == 0) {
                       
                        toast.error(ress.data.message)
                    }
                    else {
                        console.log(getValue, ress.data)
                        toast.success(ress.data.message)
                    }
                })

        }
        else {
            window.alert('Please enter your OTP invalid request.')
        }

    }

    useEffect(() => {
        if (Object.keys(getFormError).length == 0 && isSubmit) {
            console.log(getFormError)
        }
    }, [getFormError])

    const validate = (values) => {
        const errors = {}
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
        if (!values.username) {
            errors.username = 'user name is required'
        }


        if (!values.email) {
            errors.email = 'email is required...!'
        }
        else if (!regex.test(values.email)) {
            errors.email = 'This is not a valid email format!'
        }
        if (!values.password) {
            errors.password = 'password is required...!'
        }
        else if (values.password.length < 12) {
            errors.password = 'Password must be 12 character!'
        }
        else if (values.password.length > 13) {
            errors.password = 'Password cannot be exceed more than 12 character!'
        }
        if (!values.phone) {
            errors.phone = 'phone is required...!'
        }
        else if (values.phone.length > 10) {
            errors.phone = 'phone cannot be exceed more than 10 character!'
        }
        else if (values.phone.length < 10) {
            errors.phone = 'phone cannot be suxceed less than 10 character!'
        }
        if (!values.otp) {
            errors.otp = 'otp is required..!'
        }
        else if (values.otp.length >= 7) {
            errors.otp = 'OTP must  6 Number...!'
        }
        else if (values.otp.length <= 5) {
            errors.otp = 'Otp invalid..!'
        }
        if (!values.locations) {
            errors.locations = 'Location is required..'
        }
        return errors

    }

    const { getLoginToken} = useContext(SnitchContext)

    return (
       <>

        {!getLoginToken ? <>


             <>
          <Toaster
  position="top-right top-[50%]"
  reverseOrder={false}
/>
             
            {RemovedData == true ?
               
               
                <>

                    <div className='bg-[rgba(0,0,0,0.7)] fixed h-full w-full z-[99]'>

                    </div>
                    <div className=' animate__animated animate__fadeInUpBig  rounded w-[600px] fixed z-[999] left-[35%] top-[2%] p-8 welcome bg-gradient-to-r  from-[#a5f7e8] to-[#f3f6f6]'>
                        {getCross == true ?
                            <RxCross1 onClick={() => setLayout(!getLayout)} className='absolute right-[-10px] cursor-pointer top-[-10px] bg-[#e47e63] text-white rounded-full h-[20px] w-[20px] p-1' />
                            :

                            ''
                        }



                        <div className='absolute top-[15px] rotate-120 left-[60px] '>
                            <img src="https://png.pngtree.com/png-clipart/20241223/original/pngtree-d-sleek-and-professional-welcome-logo-design-on-transparent-background3d-background-png-image_18135923.png" alt="" className=' h-[100px] w-[100px]top-[400px]' />
                        </div>

                        <div className=''>


                            <div className='bg-[#fefefe]  overflow-y-scroll shadow-2xl inset-0 w-full origin-center p-4 max-w-[400px] mx-auto bb2   '>

                                <div>
                                    <h5 className='text-center font-bold  text-[30px] underline text-[#292828]'>Sign in.</h5>

                                    {getOtpTrue ?


                                        <>


                                            <form onSubmit={SubmitOTP} action="" className='mt-5'>

                                                <div>

                                                    <div className="w-full max-w-md h-12 mb-2  gap-3 flex items-center">
                                                        <div className="flex items-center h-full w-full text-sm text-gray-500 bg-white border border-gray-500/30 rounded">
                                                            <button className="h-full px-3">
                                                                <CiUser className='text-[25px]' />

                                                            </button>
                                                            <input autoFocus onChange={UserValue} value={getValue.otp} name='otp' className="outline-none bg-transparent h-full w-full" type="text" placeholder="Enter your otp" />

                                                        </div>


                                                    </div>
                                                    <p className='text-[#fb1212] block uppercase ani text-[12px] p-1'>{getFormError.otp}</p>

                                                </div>







                                                <button className="bg-[#070707]  p-3 relative z-0 shadow-2xl w-[360px] overflow-hidden text-white flex items-center justify-center   transition duration-300 active:scale-100">
                                                    <button type='submit' className=''> Verify OTP</button>
                                                    <IoIosArrowForward className='text-[20px]' />

                                                </button>
                                            </form>


                                        </>


                                        :

                                        <>

                                            <form onSubmit={SubmitUserData} className="mt-5">

                                                {/* Username */}
                                                <div>
                                                    <div className="w-full max-w-md h-12 mb-2 flex items-center">
                                                        <div className="flex items-center w-full h-full bg-white border border-gray-500/30 rounded">
                                                            <button type="button" className="h-full px-3">
                                                                <CiUser className="text-[25px]" />
                                                            </button>
                                                            <input
                                                                onChange={UserValue}
                                                                value={getValue.username}
                                                                name="username"
                                                                className="outline-none bg-transparent w-full h-full"
                                                                type="text"
                                                                placeholder="Enter your name"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-[#fb1212] text-[12px]">{getFormError.username}</p>
                                                </div>

                                                {/* Email */}
                                                <div>
                                                    <div className="w-full max-w-md h-12 mb-2 flex items-center">
                                                        <div className="flex items-center w-full h-full bg-white border border-gray-500/30 rounded">
                                                            <button type="button" className="h-full px-3">
                                                                <CgMail className="text-[25px]" />
                                                            </button>
                                                            <input
                                                                onChange={UserValue}
                                                                value={getValue.email}
                                                                name="email"
                                                                className="outline-none bg-transparent w-full h-full"
                                                                type="text"
                                                                placeholder="Enter your email"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-[#fb1212] text-[12px]">{getFormError.email}</p>
                                                </div>

                                                {/* Phone */}
                                                <div>
                                                    <div className="w-full max-w-md h-12 mb-2 flex items-center">
                                                        <div className="flex items-center w-full h-full bg-white border border-gray-500/30 rounded">
                                                            <button type="button" className="h-full px-3">
                                                                <FaPhoneAlt className="text-[25px]" />
                                                            </button>
                                                            <input
                                                                onChange={UserValue}
                                                                value={getValue.phone}
                                                                name="phone"
                                                                className="outline-none bg-transparent w-full h-full"
                                                                type="text"
                                                                placeholder="Enter your phone"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-[#fb1212] text-[12px]">{getFormError.phone}</p>
                                                </div>

                                                {/* Password */}
                                                <div>
                                                    <div className="w-full max-w-md h-12 mb-2 flex items-center">
                                                        <div className="flex items-center w-full h-full bg-white border border-gray-500/30 rounded">
                                                            <button type="button" className="h-full px-3">
                                                                <RiLockPasswordLine className="text-[25px]" />
                                                            </button>
                                                            <input
                                                                onChange={UserValue}
                                                                value={getValue.password}
                                                                name="password"
                                                                className="outline-none bg-transparent w-full h-full"
                                                                type="text"
                                                                placeholder="Enter your password"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-[#fb1212] text-[12px]">{getFormError.password}</p>
                                                </div>

                                                {/* Location */}
                                                <div>
                                                    <div className="w-full max-w-md h-20 mb-2 flex items-center">
                                                        <div className="flex items-center w-full h-full bg-white border border-gray-500/30 rounded">
                                                            <textarea
                                                                onChange={UserValue}
                                                                value={getValue.locations}
                                                                name="locations"
                                                                className="outline-none bg-transparent w-full h-full p-2"
                                                                placeholder="Enter your location"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-[#fb1212] text-[12px]">{getFormError.locations}</p>
                                                </div>

                                                {/* Submit Button */}
                                                <button
                                                    disabled={!isFormValid}
                                                    type="submit"
                                                    className={`mt-2  ${isFormValid && !loading
                                                        ? "bg-black cursor-pointer w-[350px] p-3 text-white flex items-center justify-center"
                                                        : "bg-gray-500 w-[360px] p-3 text-white flex cursor-not-allowed items-center justify-center"
                                                        }`}
                                                >
                                                   {loading ? "Loading..." : "Register Now"}

                                                  {!loading && <IoIosArrowForward className="text-[20px]" />}
                                                </button>

                                            </form>



                                        </>
                                    }








                                </div>

                            </div>
                        </div>

                    </div>

                </>

                :


                ''


            }
        </>



             </>
            
            
            :
            
             ''
            
            }
       
       </>
    )
}



/* Login  programing */

'use client'
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import toast, { Toaster } from 'react-hot-toast';
import { SnitchContext } from '@/app/ContextApi/Context';
import Layout from '../LaoutModal/Layout';
import 'animate.css';
import { useRouter } from 'next/navigation';


export default function User({getUser,setUser}) {
   const [getError,setError] = useState({})
   const initialState = {email :'', password:'', otp :''}
   const [getDatas,setDatas] = useState(initialState)
   const [getOtpDatas,setOtpDatas] = useState({})
   const {getLoginToken,setLoginToken} = useContext(SnitchContext)

   const Route = useRouter()

   useEffect(()=>{
       if(getLoginToken!=='' || getLoginToken!==null || getLoginToken!==undefined){
            Route.push('/account')
       }
   },[getLoginToken])

   const ChangeUser = (event)=>{
     const {name,value} = event.target
      if(name==='password'){
         let val = value.replace(/\s/g, '');
         if(val.length>13){
           val = val.slice(0,13)
          }
          setDatas({...getDatas,[name] : val})
         return
      }
     setDatas({...getDatas,[name] : value})
   }

   let [getModalData,setModalData] = useState(false)
   const [Message,setMessage] = useState('')
   const FindOTP = (e)=>{
      e.preventDefault()
      console.log("OTP Verified")
      axios.post('http://localhost:4444/websites/user-authentication/verify-otp-2', {email:getEmail, otp:getDatas.otp})
      .then((res)=>{
          if(res.data.status==0){
            setError({otp:res.data.message})
          }
          else{
            toast.success(res.data.message)
            
            console.log("OTP Verified Successfully")
            setOtpDatas(res.data)
            setModalData(true)
            setMessage(res.data.message1)
            setLoginToken(res.data.token)
          }
      })
   }

   

   useEffect(()=>{
      if(Object.keys(getError).length==0){
         console.log(getError)
      }
   },[getError])

   const validate = (value)=>{
      const error = {}
       const Regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
      if(!value.email){
        ( error.email) = 'Email is required'
      }
      else if(!Regex.test(value.email)){
          error.email = 'Invalid Email!'
      }
      else if(value.password.length<11){
          error.password = 'Password must be 11 characters!'
      }
      else if(!value.password){
          error.password = 'Password is required'
      }
      else if(value.otp.length<13){
          error.otp = 'OTP must be 13 digits!'
      }
      else if(!value.otp){
          error.otp = 'OTP is required'
      }
      return error
   }
   
   const [getOtpTrue,setOtpTrue] = useState(false)
   const [getEmail,setEmail] = useState('')
   const[getModal,setModal] = useState(<Layout/>)
   const [getLoading,setLoading] = useState(false)
   

   

 
     let Insert_Data = (e)=>{
        e.preventDefault()
        console.log("Inserted")
        setError(validate(getDatas))
        axios.post('http://localhost:4444/websites/user-authentication/login-user',getDatas)
        .then((res)=>{
          if(res.data.status==0){
            setError({email:res.data.message})
            return
          }
          else{
             console.log(res.data)
            toast.success(res.data.message)
           
            setOtpTrue(true)
            console.log("Token in user modal:", res.data.token, getToken)
            setEmail(res.data.AuthData)
            setModal(<Layout/>)
            setLoading(res.data)
            
            
            


          }
           
        })
        .catch((err)=>{
            console.log(err)
        })
     }

     
   
  return (
   <>

    <Toaster
            position="bottom-right bottom-[50%]"
            reverseOrder={false}
          />
    
    
        
     <div className='bg-[rgba(0,0,0,0.68)] fixed h-[600px] top-0 w-full z-[999]' >

    </div>

      {getModalData==true ? 


      <>
        <div className='bg-[#fff]  w-[300px]   rounded-t-2xl fixed z-[99999] left-[38%] top-[25%] animate__animated animate__fadeInDownBig '>
        <RxCross1 className='absolute  right-0 top-[-20px] text-[20px] text-[#7d7b7b text-[#c7c6c6] hover:bg-[#f34545] cursor-pointer w-[30px] ' onClick={()=>setUser(!getUser)}/>

          <div className='6'>
             <div className='bg-[#8bc349] h-[150px] w-full p-4 rounded-t-2xl'>

               <img src="https://i.pinimg.com/originals/b0/e0/e9/b0e0e9129ef97614535d929a43831956.gif" alt=""  className='h-[100px] w-[100px] table mx-auto rounded-full'/>
               <h5 className='text-center text-[white] space-x-1 uppercase'>Success</h5>
                
             </div>
            
            <p className='text-center text-[15px] text-[#121011] p-4'>{Message}</p>
            <button onClick={()=>setUser(!getUser)} className="px-8 mb-4 text-[14px] table uppercase  mx-auto py-2.5 text-center text-white rounded-full  p-3 w-[150px] font-medium mt-4 cont cursor-pointer">Continue</button>
          </div>

        </div>
      
      </>

       : 



        <div className='bg-[#fff]  w-[750px]  rounded fixed z-[99999] left-[25%] top-[25%]'>
        <RxCross1 className='absolute  right-0 top-[-22px] text-[20px] text-[#7d7b7b text-[#c7c6c6] hover:bg-[#f34545] cursor-pointer w-[30px] ' onClick={()=>setUser(!getUser)}/> 

            {getOtpTrue ?


              <div className='grid grid-cols-[50%_auto] '>

                <div className='border-r-[4px] border-solid border-[#479a17]'>
                    <img src="https://img.freepik.com/premium-vector/otp-authentication-secure-verification_7087-3082.jpg" alt="" className='h-full p-3'/>
                </div>

                <div>
                <div className='p-4'>
                     <h2 className='text-center uppercase font-bold text-[20px] mt-[20%]'>Enter OTP</h2>
                     <p className='text-center text-[14px] text-[#111111]'>We have sent an OTP to your registered email address <span className='text-[#0f0f0f]'>{getEmail}</span></p>
                      
                      { <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.otp}</p>}
                      <form action="" onSubmit={FindOTP}>
                          <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300  focus-within:ring focus-within:ring-[#0c0c0c] transition-all overflow-hidden">
                      <span className='text-[#93959c]'>OTP</span>
                    <input autofocus onChange={ChangeUser} value={getDatas.otp} name='otp' type='text' className="h-full px-2 w-full outline-none bg-transparent" placeholder=""  />
                          </div>
                              
                           {getOtpDatas.length!==0 &&  <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white bg-[#347a16] p-3 font-medium sub cursor-pointer w-[250px]">{getLoading.length==1  ? 'loading' : 'Verify OTP'}</button>}
                        <div className=" ">

                        
                          
            </div>
                      </form>
                </div>
                <p onClick={()=>setModal(getModal)} className='text-[#3d1cf9] text-[text-[14px] underline text-center'>Resend OTP</p>

                </div>


              </div>

            
            
            :  

             <div className='grid grid-cols-[50%_auto] border-r-3 border-solid border-[#479a17] '>
                <div className=''>
                    <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/login.jpg?v=1737548884" alt="" className='h-full '/>
                </div>

                <div>
                <div className='p-4'>
                     <h2 className='text-center uppercase font-bold text-[20px] mt-[20%]'>Login or Signup</h2>
                     <p className='text-center text-[12px] text-[#93959c]'>Unlock coupons, profile and much more</p>

                     <form action="" onSubmit={Insert_Data}>
                           <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.email}</p>
                         <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300  focus-within:ring focus-within:ring-[#0c0c0c] transition-all overflow-hidden">
                      <span className='text-[#93959c]'>Email</span>
                    <input  onChange={ChangeUser} value={getDatas.email} name='email' type='text' className="h-full px-2 w-full outline-none bg-transparent" placeholder=""  />

                    
                    
                         </div>
                          <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.password}</p>

                         <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300  focus-within:ring focus-within:ring-[#0c0c0c] transition-all overflow-hidden">
                      <span className='text-[#93959c]'>Key</span>
                    <input  onChange={ChangeUser} value={getDatas.password} name='password' type='text' className="h-full px-2 w-full outline-none bg-transparent" placeholder=""  />

                    
                    
                         </div>
                  

                  

                    <button> </button>
                   
                
                        <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white bg-[#347a16] p-3 font-medium sub cursor-pointer w-[250px]">{getLoading.length==1  ? 'loading' : 'Login'}</button>
                       
                     </form>
                </div>
                <p className='text-[#3d1cf9] text-[text-[14px] underline text-center'>Register Now</p>
            </div>
            </div>

           
           
            
            }

            

            
  
     </div>



      }

    
   </>
     
  )
}



/* closed */


/* product adding and details self code programmig */



 'use client'
 import React, { useContext, useState } from 'react'
 import { AiOutlineDelete } from "react-icons/ai";
 import { SnitchContext } from '../ContextApi/Context';
 import Swal from 'sweetalert2';
 
 
 
 
 export default function CartData() {
    
   const {Cart,setCart} = useContext(SnitchContext)
   return (
     <div>
         {Cart.length>=1 ?
 
          Cart.map((items,index)=>{
             return(
 
               <div key={index}>
                <CartProduct items={items} /> 
              </div>
 
             )
          })
         
         :
 
         <>
 
           <div className='fixed top-[60%] left-[35%] shadow-[0px_0px_10px_2px_#ccc] rounded-full bg-white p-1 h-[40px] w-[40px] z-[9999]'>
 
             <div
               className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-[#1f7009] border-r-transparent align-[-0.125em] mt-1 mx-1   motion-reduce:animate-[spin_0.1s_linear_infinite]"
               role="status">
               <span
                 className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap  !border-0 !p-0 ![clip:rect(0,0,0,0)]"
               >Loading...</span>
             </div>
 
           </div>
 
         </>
         }
         
     </div>
   )
 }
 
 const CartProduct = ({ items }) => {
 
   const { Cart, setCart } = useContext(SnitchContext)
 
   const deleteData = () => {
 
     Swal.fire({
       title: 'Are you sure?',
       text: "You won't be able to revert this!",
       icon: 'warning',
       showCancelButton: true,
       confirmButtonColor: '#3085d6',
       cancelButtonColor: '#d33',
       confirmButtonText: 'Yes, delete it!'
     }).then((result) => {
       if (result.isConfirmed) {
         const updatedCart = Cart.filter((ele) => ele._id !== items._id)
         setCart(updatedCart)
       }
     })
 
 
   }
 
   return (
     <>
         {Cart.length==0 ?
 
 
           <>
             <div className="flex justify-center items-center col-span-5 h-[300px]">
               <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#f37a47] border-r-transparent">
 
               </div>
             </div>
           
           
           </>
         
         :
 
 
 
          <div className='border-1 border-solid p-3 mb-2 border-[#139a0c] rounded-[8px] shadow-[0px_0px_20px_2px_#72f86b_inset] h-[230px]'>
 
         <div className='flex justify-between bg-[#fff] rounded shadow-2xl'>
 
           <div className='flex gap-2'>
 
             <div className='h-[200px] w-[170px] p-1'>
               <img
                 src={items.ProductImage}
                 alt=""
                 className='h-full w-full'
               />
             </div>
 
             <div className='block text-[14px] mt-[50px]'>
 
               <p>{items.ProductName}</p>
 
               <h5>
                 {items.Ratting} | {items.color} | QTY | {items.QTY}
               </h5>
 
               <div className='relative'>
 
                 <button className='uppercase'>
                   move to wishlist
                 </button>
 
                 <p className='absolute left-[0px] font-bold text-[#1a4d17]'>
                   ₹{items.Price}.00/-
                 </p>
 
               </div>
 
             </div>
 
           </div>
 
           <div title='Remove'>
 
             <button type='button' className='p-2 text-[20px] cursor-pointer text-[#f70b0b]'
               onClick={deleteData}
             >
               <AiOutlineDelete />
             </button>
             
           </div>
 
         </div>
 
       </div>
 
 
 
         
       
       }
 
      
 
     </>
   )
 
 }
 


/* closed */




/*  Cart Data program */


'use client'
import React, { useContext, useEffect, useState } from 'react'
import CartData, { faqsCoupons } from '../CartData'
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { CouponsData } from '@/app/CouponsFaq';
import { SnitchContext } from '@/app/ContextApi/Context';
import User from '@/app/Modal/UserModal/User';
import confetti from 'canvas-confetti';
import Link from 'next/link';


export default function page() {
    
   const CouponsData = [
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
        {name:'new15', apply:'apply',para :'Get 15% off upto ₹750 on purchases above ₹4000', save:'You', saved :'save₹700'},
   ]
   const [getOpen,setOpen] = useState(false)
   const [getFormError,setFormError] = useState({})
   const initialState = {coupons :''}
   const [getCoupons,setCoupons] = useState(initialState)
   const ChangeCoupons = (event)=>{
        const {name,value} = event.target
         if(name==='coupons'){
           const onlyNumbers = value.replace(/[^0-9]/g, "");
           if(onlyNumbers.length>10){
             /*  onlyNumbers = onlyNumbers.slice(0,10) */
           }
          setCoupons({...getCoupons, coupons:onlyNumbers})
          return

         }
        
       
        setCoupons({...getCoupons,[name] : value})
   }
   let ApplyCoupons = (event)=>{
      event.preventDefault()
      setFormError(validate(getCoupons))

   }

   useEffect(()=>{
      if(Object.keys(getFormError).length==0){
         console.log(getFormError)
      }
   },[getFormError])

   let validate = (values)=>{
      let error = {}
      if(!values.coupons){
         error.coupons = 'Invalid coupon. Applicable only on Select Styles'
      }
      return error
   }

    const {getAddresses,setAddresses, Cart,setCart, getLoginToken,setLoginToken} = useContext(SnitchContext)

    let [getAmount,setAmount] = useState(0)
    let Discount = getAmount
    let platformCharge = 3
    let [getPrice,setPrice] = useState(0)
   

     let shippingCharcge = 10
      useEffect(()=>{
          let Total=0
          Cart.filter((qty)=>{
             Total+=((qty.Price)*(qty.QTY))
            /*  setPrice(qty.Price) */
          })
          
          setAmount(Total)
      },[Cart])

      let [getOpens, setOpens] = useState(false)

      let PaymentMethod = [
         {id:'tab1',name:'Cash on Delivery'},
         {id:'tab2',name:'Rozar Pay'},
      ]

      let [getSelectedTab,setSelectedTab] = useState('tab1')


      let PaymentData = {
         tab1:(<>
         Cash on Delivery

           <div className='bg-[#f9f9f9] p-4 '>

            <div className="flex h-[700px] w-full">
            <div className="w-full hidden md:inline-block">
                <img className="h-full" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/leftSideImage.png" alt="leftSideImage" />
            </div>
        
            <div className="w-full flex flex-col items-center justify-center">
        
                <form className="md:w-96 w-80 flex flex-col items-center justify-center">
                    <h2 className="text-4xl text-gray-900 font-medium">Sign in</h2>
                    <p className="text-sm text-gray-500/90 mt-3">Welcome back! Please sign in to continue</p>
        
                    <button type="button" className="w-full mt-8 bg-gray-500/10 flex items-center justify-center h-12 rounded-full">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg" alt="googleLogo" />
                    </button>
        
                    <div className="flex items-center gap-4 w-full my-5">
                        <div className="w-full h-px bg-gray-300/90"></div>
                        <p className="w-full text-nowrap text-sm text-gray-500/90">or sign in with email</p>
                        <div className="w-full h-px bg-gray-300/90"></div>
                    </div>
        
                    <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input type="email" placeholder="Email id" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                    </div>
        
                    <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        <input type="password" placeholder="Password" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />
                    </div>
        
                    <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
                        <div className="flex items-center gap-2">
                            <input className="h-5" type="checkbox" id="checkbox" />
                            <label className="text-sm" htmlFor="checkbox">Remember me</label>
                        </div>
                        <a className="text-sm underline" href="#">Forgot password?</a>
                    </div>
        
                    <button type="submit" className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity">
                        Login
                    </button>
                    <p className="text-gray-500/90 text-sm mt-4">Don’t have an account? <a className="text-indigo-400 hover:underline" href="#">Sign up</a></p>
                </form>
            </div>
        </div>
               
           </div>
         </>),
         tab2:(<>
            Rozar Pay

            <div>
               <h4 className='mt-4 font-bold'>How to Pay using Rozar Pay?</h4>
               <p className='mt-2 text-[14px]'>1. Select the Rozar Pay option at checkout.</p>
               <p className='mt-2 text-[14px]'>2. You will be redirected to the Rozar Pay payment gateway.</p>
               <p className='mt-2 text-[14px]'>3. Enter your payment details and complete the transaction.</p>
               <p className='mt-2 text-[14px]'>4. Once the payment is successful, you will receive a confirmation email.</p>
               <p className='mt-2 text-[14px]'>5. Enjoy your purchase!</p>
           </div>
         
         </>)
      }


      let [PaymentSuccess,setPaymentSuccess] = useState(false)

      



  return (
    <>
           {!PaymentSuccess ? '' : 
           
           
            <div className='bg-[rgba(0,0,0,0.5)] h-full w-full fixed z-[99]'  >
            <div className='bg-[#fafaf7] p-4 text-center fixed top-[50px]   z-[999]  w-[600px] left-[50%] translate-x-[-50%] rounded-lg shadow-lg  '>
               <p onClick={()=>setPaymentSuccess(!PaymentSuccess)} className='absolute right-0 '>Remove</p>
                
               <div>
                   <h4 className='text-[20px] font-bold'>Select Your Payment</h4>
                     <div className='grid grid-cols-2 text-white items-center justify-center gap-10 mt-4'>
                       
                           {PaymentMethod.map((items, index) => {
  const active = getSelectedTab === items.id;

  return (
    <div
      key={items.id}
      onClick={() => setSelectedTab(items.id)}
      className={`
        relative overflow-hidden
        p-4 flex gap-4 items-center justify-center cursor-pointer rounded-full
        border transition-all duration-500 ease-in-out
        ${active 
          ? 'border-black scale-[1.02]' 
          : 'text-[#1d1c1c] hover:border-black hover:scale-[1.02]'
        }
      `}
    >
      {/* Animated background layer */}
      <span
        className={`
          absolute inset-0 -z-10
          transition-all duration-500 ease-in-out
          ${active 
            ? 'bg-[#159304] translate-x-0 opacity-100 shadow-lg-inner text-[#fff] ' 
            : 'bg-transparent -translate-x-full opacity-0 text-[#141414]'
          }
        `}
      />

      <input
        type="radio"
        name="payment"
        checked={active}
        readOnly
        className="w-4 h-4"
      />

      <label
        htmlFor={items.id}
        className="text-[16px] select-none"
      >
        {items.name}
      </label>
    </div>
  );
})}

                       
                     </div>
               </div>

                {PaymentData[getSelectedTab]}

            </div>
          </div>
           
           }
         
         
         
             {Cart.length>=1 ? 


                <>


                 <div className='grid grid-cols-[55%_auto] border-1 p-4 border-solid border-[#ccc] gap-6 max-w-[1000px] mx-auto mt-[10%] bg-[#e0ffea]'>
           <div className=''>
             <CartData/>
           </div>

              

           <div className='bg-white p-4'>
                <div className='border-1  border-solid mb-3 p-3 flex justify-between items-center border-[#e7e5e5]'>

                   <div className='flex gap-6 items-center'>
                       <div>
                        <TbTruckDelivery className='text-[#e16e50] text-[30px]'/>
                       </div>
                        {getAddresses ? 


                         <>
                          <p className='text-[12px]'>{getAddresses.address} {getAddresses.pincode }</p>

                         </>
                        
                        :


                       <div className='block'>
                          <h4>Delivering to <span className='font-bold'>843103</span></h4>
                          <h4>Dahila, Muzaffarpur,Bihar</h4>
                        </div>


                        }
                        

                       

                   </div>
                    <div>
                           <button className='uppercase font-bold'>Change</button>
                        </div>

                </div>


                <div className='border-1  border-solid border-[#e7e5e5] mb-3'>
                   <div className='  p-3 flex justify-between items-center '>


                    

                   <div className='flex gap-6 items-center'>
                       <div>
                         <img src="https://www.ampersand.in/static/media/design.ae547a2881836c433841.gif" alt="" className='h-[50px] w-[50px]'/>
                       </div>
                        <div className='block'>
                          <h4>Save <span className='font-bold'>₹200</span> with <span  className='font-bold'>NEW10</span></h4>
                          <button type='button' onClick={()=>setOpen(!getOpen)} className='uppercase cursor-pointer  text-[14px] text-[#e47e63]'>{getOpen ? "Close Coupons and Gift Cards ▲" : "View Coupons and Gift Cards ▼"}</button>
                          
                          <div className=''>
                             
                            

                          </div>

                        </div>

                       

                   </div>
                        <div>
                           
                           <button className='text-[18px] font-bold uppercase'>apply</button>

                        </div>

                       

                </div>
                 <div className={` overflow-hidden  transition-all duration-700 ease-in-out ${getOpen ? "max-h-[1000px]" : "max-h-0"} space-y-4`}> 
         

                            <div className="p-4 ">
                               <form onSubmit={ApplyCoupons} className="flex items-center border gap-2 bg-white border-gray-500/30 h-12 max-w-md w-full  overflow-hidden">
                               <input name='coupons' onChange={ChangeCoupons} value={getCoupons.coupons} autoFocus type="text" placeholder="ENTER COUPONS CODE" className="w-full h-full pl-6 outline-none text-sm bg-transparent placeholder-gray-500" />
                              <button type="submit" className={`px-2 py-2  text-black   transition-all duration-300  ${getCoupons.coupons.trim() !== "" ? "font-bold" : "font-normal  "}`}>Apply</button>
       
         
                                 </form>
                           
                           <p className='text-[#e47e63] text-[12px] font-bold uppercase'>{getFormError.coupons}</p>
                            </div>

                            <h4 className='p-4 text-center font-bold uppercase text-[20px]'>Available for you</h4>

                             {CouponsData.map((items,index)=>{
                               return(
                                 <>
                                   <div className='border-1 border-solid border-[#ccc] m-2 p-2'>

                               <div className='flex justify-between p-2'>
                                   <div>
                                     <h5 className='uppercase text-[18px] font-bold'>new15</h5>
                                    <p className='uppercase text-[18px] mb-3'>You <span className='text-[#e47e63] text-[14px]'>save₹700</span></p>
                                     <p className='text-[12px]'>Get 15% off upto ₹750 on purchases above ₹4000 </p>

                                   </div>
                                  
                                   <div>
                                     <button className='uppercase text-[18px] font-bold'>apply</button>
                                   </div>
                               </div>

                            </div>
                                 </>
                               )
                             })}

                           

                        </div>
                         <button type='button' onClick={()=>setOpen(!getOpen)} className='uppercase cursor-pointer mx-2 p-2  text-[14px] text-[#e47e63]'>{getOpen ? "Show less" : ""}</button>
                </div>
                 
                    
                       <>
                        <div className='border-1 p-4 border-solid border-[#e7e5e5]'>
                     <div>
                        <h5 className=' uppercase font-bold text-center mb-4'>price details</h5>

                         <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Platform Charge</p>
                             <p>₹{platformCharge}</p>
                         </div>
                         <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Shipping Charge</p>
                             <p>₹{shippingCharcge}</p>
                         </div>
                         <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Product Price</p>
                             <p>2 x 4 =₹350/-</p>
                         </div>
                         {/* <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Coupon Discount</p>
                             <p>₹0</p>
                         </div> */}
                         {/* <div className='flex p-1 text-[14px] justify-between  items-center'>
                             <p>Grand Total</p>
                             <p>₹3997</p>
                         </div> */}
                     </div>

                </div>
                       </>
                    
                 
                 {!getLoginToken ?
                 
                 
                  <Link href="/Check-Out/place-order">

                   <div  className="button  sub bg-[#18640e] mt-2 p-0.5 hover:scale-105 transition duration-300 active:scale-100 cursor-pointer">
                  <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white rounded-full font-medium ">
                   pay Total ₹ {getAmount+shippingCharcge+platformCharge}
                </button>
            </div>
                  </Link>


                 :
                 
                 
                 <>


                 <Link href="/Check-Out/place-order">

                   <div  className="button  sub bg-[#18640e] mt-2 p-0.5 hover:scale-105 transition duration-300 active:scale-100 cursor-pointer">
                  <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white rounded-full font-medium ">
                   pay Total ₹ {getAmount+shippingCharcge+platformCharge}
                </button>
            </div>
                  </Link>
                 
                 
                 
                 </>}

               
           </div>
          
        </div> 
                
                
                
                </>


             
              :


              <>
              
               <div>
                <h1 className='text-[20px] text-center font-bold mt-[10%]'>Your Cart is Empty 🛒</h1>
                <p className='text-center mt-2 text-[14px]'>Looks like you haven't added anything yet</p>
                <div className='flex justify-center items-center mt-4'>
                    <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="" className='h-[150px] w-[150px] opacity-80 animate-bounce'/>
                </div>
                <div className='flex justify-center items-center mt-4'>
                    <Link href={'/'} className='text-[14px] text-[#09850b] text-center block underline cursor-pointer'>Continue Shopping</Link>
                </div>
               </div>
              
              </>
             }
         
        
    </>
  )
}





/* closed */




/* register layout */

 'use client'
 import React, { useContext, useEffect, useState } from 'react'
 import axios from 'axios'
 import toast, { Toaster } from 'react-hot-toast'
 import { CiUser } from "react-icons/ci";
 import { IoIosArrowForward } from "react-icons/io";
 import { RxCross1 } from "react-icons/rx";
 import { CgMail } from "react-icons/cg";
 import { FaPhoneAlt } from "react-icons/fa";
 import { RiLockPasswordLine } from "react-icons/ri";
 import { SnitchContext } from '@/app/ContextApi/Context'
 import 'animate.css'
 
 export default function AuthLayout({ getLayout, setLayout }) {
 
   const { getLoginToken, SignInToken,setSignInToken } = useContext(SnitchContext)
 
   /* ================= STATES ================= */
   const [showModal, setShowModal] = useState(true)
   const [otpMode, setOtpMode] = useState(false)
   const [loading, setLoading] = useState(false)
   const [otpTimer, setOtpTimer] = useState(60)
 
   const [form, setForm] = useState({
     username: '',
     email: '',
     phone: '',
     password: '',
     locations: '',
     otp: ''
   })
 
   /* ================= AUTO OPEN AFTER 5 SEC ================= */
 
   let Timer = ()=>{
      setTimeout(() => {
       setShowModal(true)
     }, 5000)
    
   }
   useEffect(()=>{
      if(showModal==true){
         Timer()
      }
   },[showModal])
 
 
 
   useEffect(()=>{
       if(SignInToken==''){
         setShowModal(true)
       }
       else{
          setShowModal(false)
       }
   },[SignInToken])
  
   /* ================= OTP COUNTDOWN ================= */
   useEffect(() => {
     if (!otpMode) return
     if (otpTimer === 0) return
 
     const interval = setInterval(() => {
       setOtpTimer(t => t - 1)
     }, 1000)
 
     return () => clearInterval(interval)
   }, [otpMode, otpTimer])
 
   if (getLoginToken || !getLayout) return null
 
   /* ================= VALIDATION ================= */
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
 
   const isRegisterValid =
     form.username.trim() &&
     emailRegex.test(form.email) &&
     form.phone.length === 10 &&
     form.password.length >= 8 &&
     form.locations.trim()
 
   const isOtpValid = form.otp.length === 6
 
   /* ================= PASSWORD STRENGTH ================= */
   const passwordStrength = () => {
     const p = form.password
     if (p.length < 6) return { text: 'Weak', color: 'bg-red-500' }
     if (/[A-Z]/.test(p) && /\d/.test(p)) return { text: 'Strong', color: 'bg-green-600' }
     return { text: 'Medium', color: 'bg-yellow-500' }
   }
 
   /* ================= HANDLER ================= */
   const handleChange = e => {
     let { name, value } = e.target
     if (name === 'phone') value = value.replace(/\D/g, '').slice(0, 10)
     if (name === 'otp') value = value.replace(/\D/g, '').slice(0, 6)
     setForm({ ...form, [name]: value })
   }
 
   /* ================= API ================= */
   const submitRegister = async e => {
     e.preventDefault()
     if (!isRegisterValid) return
     setLoading(true)
     try {
       const res = await axios.post(
         'http://localhost:4444/websites/user-authentication/sign-up',
         form
       )
       toast.success(res.data.message)
       setOtpMode(true)
       setOtpTimer(60)
     } catch {
       toast.error('Registration failed')
     } finally {
       setLoading(false)
     }
   }
 
   const submitOTP = async e => {
     e.preventDefault()
     if (!isOtpValid) return
     setLoading(true)
     try {
       const res = await axios.post(
         'http://localhost:4444/websites/user-authentication/verify-otp',
         form
       )
       if(res.data.status === 1){
           setSignInToken(res.data.token)
           window.alert('Token Created Successfully', res.data.token)
       }
       
       res.data.status === 1
         ? toast.success(res.data.message) 
         : toast.error(res.data.message)
     } finally {
       setLoading(false)
     }
   }
 
  
   return (
     <>
       <Toaster position="top-right" />
 
         {/* Modal Backdrop */}
          { showModal==true ? 
 
            
 
 
              <>
 
 
            {/* ================= BACKGROUND VIDEO ================= */}
       <video
         className="fixed inset-0 w-full h-full object-cover z-[999]"
         autoPlay muted loop playsInline
       >
         <source src="/videos/signup-bg.mp4" type="video/mp4" />
       </video>
 
       <div className="fixed h-full w-full inset-0 bg-black/60 backdrop-blur-sm z-[99]" />
 
       {/* ================= MODAL ================= */}
 
       
       
         <div className="fixed inset-0 z-[999] flex bg-[#e94f4f] items-center justify-center">
           <div className="animate__animated animate__slideInRight
             w-full h-full md:h-auto md:max-w-4xl
             grid grid-cols-1 md:grid-cols-2
             bg-white md:rounded-2xl overflow-hidden shadow-2xl">
 
             {/* LEFT */}
             <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-green-700 to-green-400 text-white p-10">
               <h2 className="text-3xl font-bold">Welcome Back</h2>
             </div>
 
             {/* RIGHT */}
             <div className="p-6 relative flex items-center">
               <RxCross1
                 onClick={() => setLayout(false)}
                 className="absolute top-4 right-4 cursor-pointer"
               />
 
               <div className="w-full">
                 <h3 className="text-2xl font-bold mb-5">
                   {otpMode ? 'Verify OTP' : 'Create Account'}
                 </h3>
 
                 <form
                   onSubmit={otpMode ? submitOTP : submitRegister}
                   className="space-y-4"
                 >
                   {!otpMode && (
                     <>
                       <Input icon={<CiUser />} name="username" placeholder="Name" value={form.username} onChange={handleChange} />
                       <Input icon={<CgMail />} name="email" placeholder="Email" value={form.email} onChange={handleChange} />
                       <Input icon={<FaPhoneAlt />} name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
                       <Input icon={<RiLockPasswordLine />} name="password" placeholder="Password" value={form.password} onChange={handleChange} />
 
                       {/* PASSWORD STRENGTH */}
                       {form.password && (
                         <div className="text-sm">
                           Strength:
                           <span className={`ml-2 px-2 py-1 text-white rounded ${passwordStrength().color}`}>
                             {passwordStrength().text}
                           </span>
                         </div>
                       )}
 
                       <textarea
                         name="locations"
                         value={form.locations}
                         onChange={handleChange}
                         placeholder="Location"
                         className="w-full border rounded-lg p-3"
                       />
                     </>
                   )}
 
                   {otpMode && (
                     <>
                       <Input icon={<CiUser />} name="otp" placeholder="Enter OTP" value={form.otp} onChange={handleChange} />
                       <p className="text-sm text-gray-500">
                         OTP expires in <b>{otpTimer}s</b>
                       </p>
                     </>
                   )}
 
                   <button
                     disabled={loading || (!otpMode && !isRegisterValid) || (otpMode && !isOtpValid)}
                     className={`w-full py-3 rounded-lg flex justify-center items-center gap-2
                       ${loading || (!otpMode && !isRegisterValid) || (otpMode && !isOtpValid)
                         ? 'bg-gray-300 cursor-not-allowed'
                         : 'bg-green-700 text-white hover:bg-green-800'
                       }`}
                   >
                     {loading ? 'Processing...' : otpMode ? 'Verify OTP' : 'Register'}
                     {!loading && <IoIosArrowForward />}
                   </button>
                 </form>
               </div>
             </div>
           </div>
         </div>
       
            
            
            </>
            
            
            
      
          
            :
 
            ''
 
          }
 
           
 
            
     </>
   )
 }
 
 /* ================= INPUT ================= */
 const Input = ({ icon, ...props }) => (
   <div className="flex items-center border rounded-lg px-3 h-12">
     <span className="text-xl text-gray-500">{icon}</span>
     <input {...props} className="w-full px-2 outline-none" />
   </div>
 )
 


/* closed */


/* Header */
'use client'
import React, { useContext, useEffect, useState } from 'react'
import { CiUser } from "react-icons/ci";
import { TfiSearch } from "react-icons/tfi";
import { BsArrowRightShort, BsBagHeart } from "react-icons/bs";
import { IoChevronDown } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import MenuCategory from '../Modal/MenuCategory';
import User from '../Modal/UserModal/User';
import LocationModal from '../Modal/Location/LocationModal';
import SearchModal from '../Modal/SearchingBox/SearchModal';
import Link from 'next/link';
import { SnitchContext } from '../ContextApi/Context';
import { useRouter } from 'next/navigation';
import { animate__animated, animate__fadeInDownBig } from 'animate.css';


export default function Header() {

  const placeholders = ["T-Shirts", "Casual", "Cargo Pants", "Jeans", "Jackets"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % placeholders.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const [getMenu, setMenu] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false) // ✅ NEW
  const [getScroll, setScroll] = useState(false);
  const [getUser, setUser] = useState(false)
  const [getLocation, setLocation] = useState(false)
  const [getSerchModal, setSearchModal] = useState(false)

  const { getAddresses, Cart, getLoginToken } = useContext(SnitchContext)
  const Router = useRouter()

  // Scroll effect
  /* useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); */

  const [getScrollY, setScrollY] = useState(false);
  useEffect(()=>{

      window.onscroll = (()=>{
        let scrollHeight = scrollY
         if(scrollHeight>=200){
            setInterval(()=>{
               setScrollY(true)
            },[5000])
         }
         else{
          setScrollY(false)
         }
      })
  },[getScrollY])

  return (
    <>
      {getUser && <User getUser={getUser} setUser={setUser} />}
      {getMenu && <MenuCategory getMenu={getMenu} setMenu={setMenu} />}
      {getLocation && <LocationModal getLocation={getLocation} setLocation={setLocation} />}
      {getSerchModal && <SearchModal getSerchModal={getSerchModal} setSearchModal={setSearchModal} />}

      {/* ✅ MOBILE SIDEBAR */}
      <div className={`fixed top-0 left-0 h-full w-[75%] bg-white z-[9999] transform transition-all duration-300 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        
        <div className="flex justify-between items-center p-4 border-b">
          <p className="font-bold">Menu</p>
          <RxCross1 onClick={() => setMobileMenu(false)} className="cursor-pointer" />
        </div>

        <div className="p-4 space-y-4">

          {/* USER */}
          {!getLoginToken ? (
            <div onClick={() => { setUser(true); setMobileMenu(false) }} className="flex items-center gap-2 cursor-pointer">
              <CiUser />
              <span>Login / Signup</span>
            </div>
          ) : (
            <div onClick={() => Router.push('/account')} className="flex items-center gap-2 cursor-pointer">
              <CiUser />
              <span>My Account</span>
            </div>
          )}

          {/* CART */}
          <div onClick={() => Router.push('/account')} className="flex items-center gap-2 cursor-pointer">
            <BsBagHeart />
            <span>Cart ({Cart?.length || 0})</span>
          </div>

          {/* CATEGORY */}
          <div onClick={() => { setMenu(true); setMobileMenu(false) }} className="cursor-pointer">
            Categories
          </div>

        </div>
      </div>

      {/* OVERLAY */}
      {mobileMenu && (
        <div onClick={() => setMobileMenu(false)} className="fixed inset-0 bg-black/40 z-[9998]"></div>
      )}

      {/* ✅ HEADER */}
         {getScrollY ? 


         <>
         <nav className={`bg-[#ffffff] fixed w-full z-20 top-0 shadow animate__animated animate__fadeInDownBig`}>
        
        <div className="max-w-screen-xl mx-auto flex items-center justify-between px-3 md:px-6 py-2">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* MOBILE MENU BUTTON */}
            <img 
              onClick={() => setMobileMenu(true)}
              className="w-[22px] cursor-pointer md:hidden"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            {/* DESKTOP MENU */}
            <img 
              onClick={() => setMenu(!getMenu)} 
              className="w-[22px] cursor-pointer hidden md:block"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            {/* LOCATION */}
            <div className='hidden md:flex w-[200px] cursor-pointer items-center' onClick={()=>setLocation(!getLocation)}>
              <p className='text-[14px] line-clamp-2'>
                {getAddresses.length === 0 ? 'Select Your Address' : getAddresses.address}
              </p>
              <IoChevronDown className="mx-2" />
            </div>

          </div>

          {/* LOGO */}
          <div>
            <Link href={'/'}>
              <img src="https://www.dechx.in/cdn/shop/files/5.png" className="w-[120px] md:w-[130px]" />
            </Link>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* SEARCH */}
            <div className="hidden md:flex items-center pl-3 gap-2 border h-[42px] w-[250px]">
              <TfiSearch />
              <input
                onClick={() => setSearchModal(!getSerchModal)}
                placeholder={`Search ${placeholders[index]}`}
                className="w-full outline-none text-sm"
              />
            </div>

            {/* MOBILE SEARCH */}
            <TfiSearch className='text-[22px] md:hidden' onClick={() => setSearchModal(true)} />

            {/* DESKTOP USER */}
            <div className="hidden md:flex items-center gap-3">
              {!getLoginToken ? (
                <CiUser onClick={() => setUser(true)} className='cursor-pointer text-[21px]' />
              ) : (
                <div onClick={() => Router.push('/account')} className='cursor-pointer flex items-center'>
                  Account <BsArrowRightShort />
                </div>
              )}

              <div className='relative'>
                <BsBagHeart onClick={() => Router.push('/CartDetails/cart-details')} className='cursor-pointer text-[21px]' />
                   <h4 className={`${Cart.length > 0 ? 'absolute h-[20px] w-[20px] bg-[#ff1111] rounded-full top-[-12px] right-[-10px] text-center text-white font-semibold text-[14px]' : 'hidden'}`}>{Cart.length}</h4>
              </div>
                 <p onClick={() => Router.push('/login')} className='cursor-pointer text-[18px]' >Login </p>
            </div>
 
          </div>

        </div>
      </nav>
         
         
         </>
         

         :

         <nav className={`bg-white fixed w-full z-20 top-0 shadow `}>
        
        <div className="max-w-screen-xl mx-auto flex items-center justify-between px-3 md:px-6 py-2">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* MOBILE MENU BUTTON */}
            <img 
              onClick={() => setMobileMenu(true)}
              className="w-[22px] cursor-pointer md:hidden"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            {/* DESKTOP MENU */}
            <img 
              onClick={() => setMenu(!getMenu)} 
              className="w-[22px] cursor-pointer hidden md:block"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            {/* LOCATION */}
            <div className='hidden md:flex w-[200px] cursor-pointer items-center' onClick={()=>setLocation(!getLocation)}>
              <p className='text-[14px] line-clamp-2'>
                {getAddresses.length === 0 ? 'Select Your Address' : getAddresses.address}
              </p>
              <IoChevronDown className="mx-2" />
            </div>

          </div>

          {/* LOGO */}
          <div>
            <Link href={'/'}>
              <img src="https://www.dechx.in/cdn/shop/files/5.png" className="w-[120px] md:w-[130px]" />
            </Link>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* SEARCH */}
            <div className="hidden md:flex items-center pl-3 gap-2 border h-[42px] w-[250px]">
              <TfiSearch />
              <input
                onClick={() => setSearchModal(!getSerchModal)}
                placeholder={`Search ${placeholders[index]}`}
                className="w-full outline-none text-sm"
              />
            </div>

            {/* MOBILE SEARCH */}
            <TfiSearch className='text-[22px] md:hidden' onClick={() => setSearchModal(true)} />

            {/* DESKTOP USER */}
            <div className="hidden md:flex items-center gap-3">
              {!getLoginToken ? (
                <CiUser onClick={() => setUser(true)} className='cursor-pointer text-[21px]' />
              ) : (
                <div onClick={() => Router.push('/account')} className='cursor-pointer flex items-center'>
                  Account <BsArrowRightShort />
                </div>
              )}

              <div className='relative'>
                  <Link href={'/CartDetails/cart-details'}>
                    <BsBagHeart className='cursor-pointer text-[21px]' />
                  
                  </Link>
                   <h4 className='absolute h-[20px] w-[20px] bg-[#ff1111] rounded-full top-[-12px] right-[-10px] text-center text-white font-semibold text-[14px]'>{Cart.length}</h4>
              </div>
                 <p onClick={() => Router.push('/login')} className='cursor-pointer text-[18px]' >Login </p>
            </div>

          </div>

        </div>
      </nav>

        
         }
      
    </>
  )
}

/* Top- Product details code 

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
    axios.get(`http://localhost:4444/admin/top-product/find-top-product`)
      .then((ress) => {
        return ress.data
      })
      .then((finalResult) => {
        if (finalResult.status == 1) {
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

let ProductDatass = ({ items, getImage, setImage, getPath, getGallery, setGallery , playSounds, Confettin}) => {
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
        Price: items.price,
        MRP: items.MRP,
        Stock: items.Stock,
        sponsored: items.sponsored,
        brands: items.brands,
        color: items.color,
        size: items.size,
        Discount: items.Discount,
        ProductImage:getPath+items.ProductImage,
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
                    src={`http://localhost:4444/Uploads-Image/Top-Product/${img}`}
                    className={`${getImage === img
                      ? "h-[150px] w-[150px] rounded border-2 shadow-lg border-solid border-[#039320]"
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
              src={`http://localhost:4444/Uploads-Image/Top-Product/${getImage}`}
              className='h-[500px] w-full  '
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


/* closed */


/* T-shirt product */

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
    axios.get(`http://localhost:4444/websites/t-shirt-product/find-product-data`)
      .then((ress) => {
        return ress.data
      })
      .then((finalResult) => {
        if (finalResult.status == 1) {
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
        Price: items.price,
        MRP: items.MRP,
        Stock: items.Stock,
        sponsored: items.sponsored,
        brands: items.brands,
        color: items.color,
        size: items.size,
        Discount: items.Discount,
        ProductImage:getPath+items.ProductImage,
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
                    src={`http://localhost:4444/Uploads-Image/T-Shirt-Product/${img}`}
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
              src={`http://localhost:4444/Uploads-Image/T-Shirt-Product/${getImage}`}
              className='h-[500px] w-full  '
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


/* closed */






/* 
 loading code


*/

 {/* <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.98)]'>
  
  <div className='h-[70px] w-[70px] rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin'></div>

</div> */}

/* closed */


/* Location */

'use client'
import React, { useContext, useEffect, useState } from 'react'
import 'animate.css';
import { RxCross1 } from "react-icons/rx";
import { MdOutlineMyLocation } from "react-icons/md";
import { SnitchContext } from '@/app/ContextApi/Context';
import { IoSearchOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { GoPlus } from "react-icons/go";
import { RiArrowRightSLine } from "react-icons/ri";
import { GoHome } from "react-icons/go";
import LocationInformation from './LocationInformation';

export default function LocationModal({ getLocation, setLocation }) {

  const { getAddresses, setAddresses } = useContext(SnitchContext)

  const [getWait, setWait] = useState(false)
  const [error, setError] = useState('')
   const [query, setQuery] = useState('')
  const [focus, setFocus] = useState(false)
  const [getLocInfo,setLocInfo] = useState(false)

  // 🔥 AUTO OPEN ON PAGE LOAD
  useEffect(() => {
    const savedLocation = localStorage.getItem("user_location")

    if (!savedLocation) {
      setLocation(true) // open modal
    } else {
      setLocation(true) // already exists
      setAddresses(JSON.parse(savedLocation))
    }
  }, [])

  // 🔥 GET LOCATION
  const GetJioLocation = () => {
    if (!navigator.geolocation) {
      setError("Browser not supported")
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        fetchNominatim(lat, lon);
      },
      () => {
        setError("Permission denied ❌");
      }
    );
  };

  // 🔥 FETCH ADDRESS
  const fetchNominatim = async (lat, lon) => {
    setWait(true)

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      )

      const data = await res.json()

      const locationData = {
        pincode: data.address.postcode,
        address: data.display_name,
        state: data.address.state || ''
      }

      // ✅ Context set
      setAddresses(locationData)

      // ✅ LocalStorage save
      localStorage.setItem("user_location", JSON.stringify(locationData))

      // ✅ Close modal
      setLocation(false)

    } catch (err) {
      setError("Failed to fetch location")
    } finally {
      setWait(false)
    }
  };

  // ❌ अगर modal false है तो कुछ render नहीं होगा
  if (!getLocation) return null;

  

  return (
    <>
      {/* 🔥 BLACK GRADIENT OVERLAY */}

        {getLocInfo ? <LocationInformation getLocInfo= {getLocInfo} setLocInfo = {setLocInfo}/> : ''}


        {!getAddresses=='' ? 

          <>

<div
        className='fixed top-0 left-0 w-full h-screen z-[999] 
        bg-gradient-to-b from-black/70 to-black/40'
      ></div>

      {/* 🔥 MODAL */}
      <div className='bg-white  rounded-lg  h-[500px] animate__animated animate__fadeInUpBig w-[500px] rounded fixed top-[15%] left-[50%] translate-x-[-50%] z-[9999]'>

       <div className='bg-[#fff] p-1 w-full rounded-lg border-b-1 border-solid border-[#ccc]'>
         {/* CLOSE */}
        <RxCross1
          className='absolute right-3 top-3 text-[18px] cursor-pointer'
          onClick={() => setLocation(false)}
        />

        <h2 className='text-[14px]   p-3 text-[#a6a6a6]'>Select Location</h2>

       </div>

        <div className="bg-[#f0eeee] p-5 flex justify-center">

      <div className={`
        flex items-center gap-3 
        bg-white px-4 py-2 rounded-full
        transition-all duration-300
        ${focus ? 'w-[550px] shadow-lg border-1 border-solid border-[#01860d]' : 'w-[475px] border border-gray-300'}
      `}>

        {/* Search Icon */}
        <IoSearchOutline 

          className={`transition-all duration-300  ${focus ? 'text-green-500 scale-110' : 'text-gray-400'}`} 
          size={20} 
        />

        {/* Input */}
        <input
          type="text"
          placeholder="Search a new address"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full outline-none bg-transparent  text-gray-700 placeholder-[#444] placeholder:text-[14px]"
        />

        {/* Clear Button */}
        {query  && (
          <button onClick={() => setQuery('')}>
            <p className="text-gray-400 cursor-pointer hover:text-[#26970a] transition" size={18} >
             <RxCross2 />

            </p>
          </button>
        )}

      </div>

    </div>
  
        {/* CURRENT LOCATION */}
        <div className='flex items-center  rounded-lg  w-full justify-between bg-[#f3f5f7] mt-2 p-2 '>

           <div className='border-1 border-solid border-[#ccc] rounded  w-full  bg-white'>

              <div className='flex items-center gap-4 p-4  bg-white  '>
            <MdOutlineMyLocation className='text-[22px] text-[#0a7711]' />
             <div>
              <p className='text-[#0caa16] font-semibold'>Use My Current Location</p>
            <p className='text-[#555] text-[12px] '>Enable your current location  for better services</p>
             </div>
             <div>
             <button
          onClick={GetJioLocation}
          className={` p-2 cursor-pointer rounded-lg text-[#0e6504] 
          ${getWait ? 'border-1 border-solid border-[#1e8c12]' : 'border-1 border-solid border-[#0e6504]'}`}
        >
          {getWait ? "Waiting.." : "Enable"}
        </button>
             </div>

            <div className='text-[12px]'>
              {getAddresses ? (
                <>
                  <p><strong>{getAddresses.pincode}</strong></p>
                 {/*  <p>{getAddresses.address}</p> */}
                </>
              ) : (
                <p>Detect your location</p>
              )}
            </div>
              </div>

              <div onClick={()=>setLocInfo(!getLocInfo)} className='border-t cursor-pointer border-solid border-[#ccc]'>
                <div className='flex justify-between p-4  items-center'>
                 <div className='flex gap-5 items-center text-[#098a12]'>
                  <GoPlus  className='text-[20px]'/>

                   <h5 className='text-[#098a12] '>Add new Address</h5>
                 </div>

                  <div>
                    <h5><RiArrowRightSLine  className='text-[#098a12] '/>
</h5>
                  </div>
                 
              </div>
              </div>

           </div>

         

        </div>

        {/* BUTTON */}

          {getAddresses ? '' : <button
          onClick={GetJioLocation}
          className={`w-[400px] table mx-auto mt-5 py-3 mb-4 cursor-pointer rounded-lg text-white font-semibold
          ${getWait ? 'bg-[#477f49]' : 'bg-green-500 hover:bg-green-600'}`}
        >
          {getWait ? "Detecting..." : "Use Current Location"}
        </button>}
        

        {error && (
          <p className='text-red-500 text-sm mt-2'>{error}</p>
        )}


            


             <div className='bg-[#f3f5f7] p-2 mt-2'>
                  {getAddresses.address ? 
                  
                  


                    <>

                     <div>
                       <p className='p-2 font-semibold'>Saved Addresses</p>

           <div className='bg-white p-2 flex items-center gap-4 border-1 rounded border-solid border-[#ccc]'>

             <GoHome  className='text-[30px] text-[#098a12]'/>

              <div>
                 <b className='text-[14px] text-[#098a12]'>Home</b>
                  <p className='text-[12px] text-[#585858]'>{getAddresses.address}</p>
              </div>

           </div>
                     </div>
                    
                    
                    </>
                  
                  :



                  <>
                  <button
          onClick={GetJioLocation}
          className={`w-[400px] table mx-auto mt-5 py-3 mb-4 cursor-pointer rounded-lg text-white font-semibold
          ${getWait ? 'bg-[#477f49]' : 'bg-green-500 hover:bg-green-600'}`}
        >
          {getWait ? "Detecting..." : "Use Current Location"}
        </button>
                  
                  </>




                
                
                }
        
         </div>

         
        

      </div>
          
          </>
        
         :

         ''
        }
     

     

       
    </>
  )
}
/* closed */


/*side Menu bar */

'use client'
import React, { useState } from 'react'
import { HiOutlineX } from "react-icons/hi"
import 'animate.css'

import { MenuData, MenuTabData } from './MenuCategoryData'

export default function MenuCategory({ getMenu, setMenu }) {

  const [activeTab, setActiveTab] = useState('tab1')

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[9998]"
        onClick={() => setMenu(!getMenu)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className="
          fixed top-0 left-0 z-[9999]
          h-[600px] w-[350px]
          bg-white shadow-lg
          animate__animated animate__slideInLeft
        "
        role="dialog"
        aria-modal="true"
        aria-label="Product categories menu"
      >

        {/* Header */}
        <header className="relative border-b p-3">
          <button
            onClick={() => setMenu(!getMenu)}
            aria-label="Close menu"
            className="
              absolute left-3 top-3
              text-gray-500 hover:bg-gray-100
              p-1 rounded transition
            "
          >
            <HiOutlineX className="text-[18px]" />
          </button>

          <h2 className="text-center font-bold uppercase text-sm text-gray-800">
            Categories
          </h2>
        </header>

        {/* Tabs Navigation */}
        <nav
          className="flex gap-3 px-4 py-3 overflow-x-auto"
          aria-label="Category tabs"
        >
          {MenuData.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-selected={activeTab === item.id}
              className={`
                min-w-[100px] px-2 py-1 text-xs uppercase
                border transition
                ${
                  activeTab === item.id
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-black border-gray-300 hover:bg-gray-100'
                }
              `}
            >
              {item.data}
            </button>
          ))}
        </nav>

        {/* Tab Content */}
        <section
          className="px-4 py-2 overflow-y-auto h-[450px]"
          aria-live="polite"
        >
          {MenuTabData[activeTab]}
        </section>

      </aside>
    </>
  )
}

/* closed */


/* home carousel */

 'use client'
import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Responsive() {

  // Left Arrow
  const PrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-green-600 text-white p-3 rounded-full backdrop-blur-md transition-all duration-300"
    >
      <FaChevronLeft />
    </button>
  );

  // Right Arrow
  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-green-600 text-white p-3 rounded-full backdrop-blur-md transition-all duration-300"
    >
      <FaChevronRight />
    </button>
  );

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 4, // 🔥 3 images ek sath
    slidesToScroll: 4,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    arrows: true,
    centerMode: true,
    centerPadding: "0px",
    pauseOnHover: true,
    cssEase: "ease-in-out",

    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,

    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-white/50"></div>
    ),

    appendDots: dots => (
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
        <ul className="flex gap-3">{dots}</ul>
      </div>
    ),

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          centerMode: false
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          centerMode: false
        }
      }
    ]
  };

  const ImageSlider = [
    {
      image:
        "https://d2d5n4ft74bagm.cloudfront.net/media/banners/07b336dd-ed17-4b62-84c9-c18dc84265b3/1778234891.jpeg?w=90"
    },
    {
      image:
        "https://d2d5n4ft74bagm.cloudfront.net/media/banners/f60a0f10-ed69-47cb-b82d-6604c344666f/1778581884.jpeg?w=90"
    },
    {
      image:
        "https://d2d5n4ft74bagm.cloudfront.net/media/banners/d344a7dc-7977-4463-935c-de212f93ea97/1778582066.jpeg?w=90"
    },
    {
      image:
        "https://d2d5n4ft74bagm.cloudfront.net/media/banners/5f31ecf6-4984-4fc7-9f4c-84d2516ff3ee/1779082454.jpeg?w=90"
    },
    {
      image:
        "https://d2d5n4ft74bagm.cloudfront.net/media/banners/264d7777-c372-44f9-af64-d53ffb1d2cfe/1778829273.jpeg?w=90"
    }
  ];

  return (
    <div className="relative w-full px-2 py-6 overflow-hidden">

      <Slider {...settings}>
        {ImageSlider.map((img, index) => (
          <div key={index} className="px-2">

            <div className="relative  md:h-[350px] lg:h-[420px] overflow-hidden rounded-2xl group">

              {/* Image */}
              <img
                src={img.image}
                alt="banner"
                className="w-[600px] h-[600px] object-cover transition-all duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

            </div>

          </div>
        ))}
      </Slider>

      {/* Custom Styling */}
      <style jsx global>{`
        .slick-dots li div {
          background: rgba(255,255,255,0.5);
          width: 10px;
          height: 10px;
          border-radius: 999px;
          transition: all 0.3s ease;
        }

        .slick-dots li.slick-active div {
          background: linear-gradient(to right, #22c55e, #15803d);
          width: 28px;
          height: 10px;
          border-radius: 999px;
          box-shadow: 0 0 12px #22c55e;
        }

        .slick-slide {
          
          transform: scale(0.9);
          transition: all 0.5s ease;
        }

        .slick-center {
          opacity: 1 !important;
          
        }

        .slick-track {
          display: flex;
          align-items: center;
        }

        .slick-dots {
          margin: 0 !important;
        }
      `}</style>

    </div>
  );
}

/* export default Responsive; */

/* closed */


/* 
previouse header code



*/

 'use client'
import React, { useContext, useEffect, useState } from 'react'
import { CiUser } from "react-icons/ci"
import { TfiSearch } from "react-icons/tfi"
import { BsArrowRightShort, BsBagHeart } from "react-icons/bs"
import { IoChevronDown } from "react-icons/io5"
import { RxCross1 } from "react-icons/rx"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SnitchContext } from '../ContextApi/Context'
import MenuCategory from '../Modal/MenuCategory'
import User from '../Modal/UserModal/User'
import LocationModal from '../Modal/Location/LocationModal'
import SearchModal from '../Modal/SearchingBox/SearchModal'
import { BiUser } from "react-icons/bi";
import { FaUser } from "react-icons/fa6";
import SearchPage from '../Modal/SearchingBox/SearchModal'
import { IoIosHeartEmpty } from "react-icons/io";
import { IoMdHeart } from "react-icons/io";
import Images from '@/app/Images/download (1).svg'
import Image1 from '@/app/Images/download (2).svg'
import Image2 from '@/app/Images/download.svg'
import Profile from '@/app/Images/download (5).svg'



export default function Header() {
  const router = useRouter()
  const { getAddresses, Cart, getLoginToken,Wishlist,setWishlist } = useContext(SnitchContext)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [getMenu, setMenu] = useState(false)
  
  const [getUser, setUser] = useState(false)
  const [getSearchModal, setSearchModal] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const placeholders = [
    '"FORMAL SHIRT"',
    '"JEANS"',
    '"T-SHIRT"',
    '"SHOES"',
    '"TOP-PRODUCT"'
  ]

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    if (searchValue) return
  
    const interval = setInterval(() => {
      setAnimate(false)
  
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % placeholders.length)
        setAnimate(true)
      }, 300)
  
    }, 2500)
  
    return () => clearInterval(interval)
  }, [searchValue])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 200)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])



  return (
    <>
      {getUser && <User getUser={getUser} setUser={setUser} />}
      {getMenu && <MenuCategory getMenu={getMenu} setMenu={setMenu} />}
      
      {getSearchModal && (
        <SearchPage
          getSerchModal={getSearchModal}
          setSearchModal={setSearchModal}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-[75%] bg-white z-[9999] transform transition-all duration-300 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between items-center p-4 border-b">
          <p className="font-bold">Menu</p>
          <RxCross1 onClick={() => setMobileMenu(false)} className="cursor-pointer" />
        </div>

        <div className="p-4 space-y-4">
          {!getLoginToken ? (
            <div onClick={() => { setUser(true); setMobileMenu(false) }} className="flex items-center gap-2 cursor-pointer">
              <CiUser />
              <span>Login / Signup</span>
            </div>
          ) : (
            <div onClick={() => router.push('/account')} className="flex items-center gap-2 cursor-pointer">
              <CiUser />
              <span>My Account</span>
            </div>
          )}

          <div onClick={() => router.push('/Check-Out/checkout')} className="flex items-center gap-2 cursor-pointer">
            <BsBagHeart />
            <span>Cart ({Cart?.length || 0})</span>
          </div>

          <div onClick={() => { setMenu(true); setMobileMenu(false) }} className="cursor-pointer">
            Categories
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 bg-black/40 z-[9998]"
        />
      )}

      {/* Main Header */}
      <nav className={`bg-white fixed top-0 w-full z-20 border-b-1 border-solid border-[#ccc] shadow-lg transition-all duration-300 ${scrolled ? 'animate__animated animate__fadeInDownBig' : ''}`}>
        <div className="max-w-screen-xl mx-auto flex items-center justify-between px-3 md:px-6 py-2">

          {/* Left */}
          <div className="flex items-center gap-4">
            <img
              onClick={() => setMobileMenu(true)}
              className="w-[22px] cursor-pointer md:hidden"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSI+"
            />

            <img
              onClick={() => setMenu(!getMenu)}
              className="w-[22px] cursor-pointer hidden md:block"
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48bGluZSB5MT0iNSIgeDI9IjI0IiB5Mj0iNSIgc3Ryb2tlPSJibGFjayI+PC9saW5lPjxsaW5lIHkxPSIxMyIgeDI9IjI0IiB5Mj0iMTMiIHN0cm9rZT0iI0UxNkU1MCI+PC9saW5lPjxsaW5lIHkxPSIyMSIgeDI9IjI0IiB5Mj0iMjEiIHN0cm9rZT0iYmxhY2siPjwvbGluZT48L3N2Zz4="
            />

           
          </div>

          {/* Logo */}
          <Link href="/">
            <img
              src="https://www.dechx.in/cdn/shop/files/5.png"
              className="w-[130px] md:w-[130px] mx-[10%]"
            />
          </Link>

          {/* Right */}
          <div className="flex items-center gap-3">
          {!getSearchModal ? 

          <>

          <div className="hidden md:flex items-center pl-3 gap-2 border h-[42px] w-[280px] relative overflow-hidden">
  <TfiSearch className="text-[25px]" />

  <input
    value={searchValue}
    onChange={(e) => setSearchValue(e.target.value)}
    onClick={() => setSearchModal(!getSearchModal)}
    className="w-full outline-none text-sm bg-transparent"
  />

  {!searchValue && (
    <span
      className={`absolute left-10 text-sm text-[#000] pointer-events-none transition-all duration-500
      ${animate ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
    >
      Search {placeholders[index]}
    </span>
  )}
     {searchValue && (
    <RxCross1
      onClick={() => setSearchValue("")}
      className="text-[20px] cursor-pointer text-gray-500 mx-[20px]  hover:text-black"
    />
  )}
          </div>
          
          </>

           : 

           <>

<TfiSearch className="text-[25px]" onClick={()=>setSearchModal(!getSearchModal)} />
           
           </>
          }
            <div className="hidden md:flex items-center gap-3">
              {getLoginToken ? (
               <img src={Profile.src} onClick={() => router.push('/account')}
               className="cursor-pointer h-[25px] w-[25px] text-[21px] text-[#4e4d4d]"/>

                  
                
              ) : (
                <div>

<img src={Image1.src} onClick={() => router.push('/login')}
               className="cursor-pointer text-[21px] text-[#4e4d4d]"/>
                 

                </div>
              )}

              <div className="relative">
                <Link href="/Check-Out/checkout">
                  {/* <BsBagHeart className="cursor-pointer text-[21px]" /> */}
                  <img src={Images.src} alt="" />

                 
                </Link>

                {Cart?.length > 0 && (
                  <h4 className="absolute h-[20px] w-[20px]  rounded-full top-[-1px] right-[-11px] text-center  text-[10px] font-semibold">
                    {Cart.length}
                    
                  </h4>
                  
                )}

                
              </div>

              <div>
                {Wishlist.length>=1 ? 
                 
                 <>

                  <div className='relative mx-3'>
                    <div className='absolute right-[-2px] top-[-2px] text-[10px]'>
                      {Wishlist.length}
                    </div>
                  <img onClick={()=>router.push('/Check-Out/wishlist')} src={Image2.src} alt=""  className='cursor-pointer'/>
                  </div>

                 
                 </>
                 :

                 <>



                 
                 </>
               
              }
              </div>

            
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

/* animate__animated animate__fadeInDownBig */



/* closed */



/* login start */

'use client'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation'

import {
  RxCross2,
} from "react-icons/rx"

import {
  BiSolidEdit
} from "react-icons/bi"

import {
  FaCheckCircle,
  FaShieldAlt
} from "react-icons/fa"

import {
  FiSmartphone
} from "react-icons/fi"

import {
  FaArrowRightLong
} from "react-icons/fa6"

import {
  IoFlashOutline
} from "react-icons/io5"

import {
  MdVerifiedUser
} from "react-icons/md"

import { SnitchContext } from '../ContextApi/Context'


export default function Page() {

  const { setLoginToken, getLoginToken } = useContext(SnitchContext)

  const SEND_OTP_URL =
    process.env.NEXT_PUBLIC_SEND_OTP_URL ||
    'http://localhost:4444/websites/twallio-service/send-otp'

  const VERIFY_OTP_URL =
    process.env.NEXT_PUBLIC_VERIFY_OTP_URL ||
    'http://localhost:4444/websites/twallio-service/verify-otp'

  const router = useRouter()

  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [step, setStep] = useState('phone')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const inputRefs = useRef([])

  useEffect(() => {
    if (getLoginToken) {
      setTimeout(() => {
        router.push('/account')
      }, 2000)
    }
  }, [getLoginToken])

  // ================= PHONE =================


  /* Play Audio program while user verify otp */
   let playSounds = ()=>{
      let audio = new Audio('/Sounds/success-340660.mp3')
       audio.volume = 0.5
       audio.play().catch((error)={error})
   }
  
  /* Closed */

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10)

    setPhone(value)

    setError(
      value.length < 1
        ? 'Enter valid mobile number'
        : ''
    )
  }

  // ================= SEND OTP =================

  const sendOtp = async (e) => {

    e.preventDefault()

    if (phone.length !== 10) {
      setError('Enter valid mobile number')
      return
    }

    try {

      setIsLoading(true)

      const response = await fetch(SEND_OTP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phone })
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      setStep('otp')

      Swal.fire({
        icon: 'success',
        title: data.message || 'OTP Sent Successfully',
        timer: 1800,
        showConfirmButton: false
      })

    } catch (error) {

      Swal.fire({
        icon: 'error',
        title: error.message || 'Something went wrong',
        timer: 2000,
        showConfirmButton: false
      })

    } finally {
      setIsLoading(false)
    }
  }

  // ================= OTP =================

  const handleOtpChange = (value, index) => {

    if (!/^\d?$/.test(value)) return

    const newOtp = [...otp]

    newOtp[index] = value

    setOtp(newOtp)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpBackspace = (e, index) => {

    if (
      e.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // ================= VERIFY OTP =================

  const verifyOtp = async () => {

    const finalOtp = otp.join('')

    if (finalOtp.length !== 6) return

    try {

      setIsLoading(true)
      

      const response = await fetch(VERIFY_OTP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone,
          otp: finalOtp
        })
      })
     

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

     

      setLoginToken(data.token)

    } catch (error) {

      Swal.fire({
        icon: 'error',
        title: error.message || 'Verification Failed',
        timer: 2000,
        showConfirmButton: false
      })

    } finally {
      setIsLoading(false)
      playSounds()
    }
  }


  let [getValue, setValue] = useState("")
  useEffect(()=>{
     if(getValue) return
  },[getValue])
  let [Loading,setLoading] = useState(true)
  useEffect(()=>{
     if(Loading==true){
        setInterval(()=>{
          setLoading(false)
        },5000)
     }
  },[Loading])
  if(Loading){
     return(
      <>
       <div className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(217,116,116,0.98)]'>
  
  <div className='h-[70px] w-[70px] rounded-full border-[5px] border-[#0e8908] border-t-transparent animate-spin'></div>

</div>
      </>
     )
  }

  return (

    <div className='min-h-screen relative overflow-hidden bg-[#03140F] flex items-center justify-center px-4 pt-24 pb-20'>

      {/* ================= BACKGROUND EFFECT ================= */}

      <div className='absolute w-[500px] h-[500px] bg-green-500/20 blur-[120px] rounded-full -top-20 -left-20'></div>

      <div className='absolute w-[400px] h-[400px] bg-emerald-400/20 blur-[120px] rounded-full bottom-0 right-0'></div>

      {/* ================= CARD ================= */}

      <div className='relative z-10 w-full max-w-md rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden animate-[login_.4s_ease]'>

        {/* TOP BAR */}

        <div className='flex items-center justify-between px-6 py-5 border-b border-white/10'>

          <div>
            <h2 className='text-white font-bold text-lg'>
              Secure Login
            </h2>

            <p className='text-gray-400 text-sm'>
              Fast & protected access
            </p>
          </div>

          <button
            type='button'
            onClick={() => router.push('/')}
            className='w-10 h-10 rounded-full bg-white/10 hover:bg-red-500 transition flex items-center justify-center text-white cursor-pointer'
          >
            <RxCross2 size={20} />
          </button>

        </div>

        {/* ================= SUCCESS ================= */}

        {getLoginToken ? (

          <div className='p-10 text-center'>

            <div className='w-24 h-24 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto'>

              <FaCheckCircle className='text-green-400 text-6xl' />

            </div>

            <h2 className='text-3xl font-bold text-white mt-6'>
              Login Successful
            </h2>

            <p className='text-gray-400 mt-3'>
              Redirecting to your dashboard...
            </p>

          </div>

        ) : step === 'phone' ? (

          // ================= PHONE STEP =================

          <div className='p-8'>

            <div className='text-center'>

              <div className='w-24 h-24 rounded-[30px] bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30'>

                <FiSmartphone className='text-white text-5xl' />

              </div>

              <h1 className='text-4xl font-black text-white mt-7 leading-tight'>
                Welcome User
              </h1>

              <p className='text-gray-400 mt-3 text-sm leading-6'>
                Enter your registered mobile number
                to receive a secure OTP verification code.
              </p>

            </div>

            {/* FEATURES */}

            <div className='grid grid-cols-3 gap-3 mt-8'>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <IoFlashOutline className='mx-auto text-yellow-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Fast Login
                </p>

              </div>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <FaShieldAlt className='mx-auto text-green-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Secure
                </p>

              </div>

              <div className='bg-white/5 border border-white/10 rounded-2xl p-3 text-center'>

                <MdVerifiedUser className='mx-auto text-cyan-400 text-2xl' />

                <p className='text-xs text-gray-300 mt-2'>
                  Verified
                </p>

              </div>

            </div>

            {/* FORM */}

            <form onSubmit={sendOtp} className='mt-8'>

              <div className={`rounded-2xl border transition-all duration-300 overflow-hidden
              
                ${error
                  ? 'border-red-500'
                  : 'border-white/10 focus-within:border-green-500'
                }
              `}>

                <div className='flex items-center px-5 h-16 bg-white/5'>

                  <span className='text-white font-semibold mr-4 text-lg'>
                    +91
                  </span>

                  <input
                    type='text'
                    autoFocus
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder='Enter mobile number'
                    className='w-full bg-transparent outline-none text-white text-lg placeholder:text-gray-500'
                  />

                </div>

              </div>

              {error && (
                <p className='text-red-400 text-sm mt-3'>
                  {error}
                </p>
              )}

              <button
                type='submit'
                disabled={phone.length !== 10 || isLoading}
                className='w-full h-16 rounded-2xl mt-7 bg-gradient-to-r from-green-500 to-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-white font-bold flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer shadow-2xl shadow-green-500/20'
              >

                {isLoading ? 'Sending OTP...' : 'Continue'}

                <FaArrowRightLong />

              </button>

            </form>

          </div>

        ) : (

          // ================= OTP STEP =================

          <div className='p-8'>

            <div className='text-center'>

              <div className='w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-2xl shadow-green-500/30'>

                {phone.slice(6)}

              </div>

              <h2 className='text-4xl font-black text-white mt-6'>
                Verify OTP
              </h2>

              <p className='text-gray-400 mt-3 text-sm leading-6'>
                We have sent a secure 6 digit verification code
                to your registered mobile number.
              </p>

              <div className='flex items-center justify-center gap-2 mt-4'>

                <p className='text-white font-semibold'>
                  +91 {phone}
                </p>

                <BiSolidEdit
                  onClick={() => {
                    setStep('phone')
                    setOtp(Array(6).fill(''))
                  }}
                  className='text-green-400 cursor-pointer text-xl'
                />

              </div>

            </div>

            {/* OTP BOX */}

            <div className='flex justify-between gap-2 mt-10'>

              {otp.map((digit, index) => (

                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type='text'
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handleOtpChange(e.target.value, index)
                  }
                  onKeyDown={(e) =>
                    handleOtpBackspace(e, index)
                  }
                  className='w-14 h-16 rounded-2xl bg-white/5 border border-white/10 text-center text-white text-2xl font-bold outline-none focus:border-green-500 transition-all'
                />

              ))}

            </div>

            {/* VERIFY BTN */}

            <button
              onClick={verifyOtp}
              disabled={otp.join('').length !== 6 || isLoading}
              className='w-full h-16 rounded-2xl mt-10 bg-gradient-to-r from-green-500 to-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-white font-bold disabled:opacity-50 cursor-pointer shadow-2xl shadow-green-500/20'
            >

              {isLoading
                ? 'Verifying...'
                : 'Verify & Continue'
              }

            </button>

            {/* FOOTER */}

            <div className='mt-7 text-center'>

              <p className='text-gray-400 text-sm'>

                Didn’t receive the code?

                <span
                  onClick={() => {
                    setStep('phone')
                    setOtp(Array(6).fill(''))
                  }}
                  className='text-green-400 ml-2 cursor-pointer font-semibold'
                >
                  Resend OTP
                </span>

              </p>

              <div className='flex items-center justify-center gap-2 mt-5 text-xs text-gray-500'>

                <FaShieldAlt />

                <span>
                  End-to-end encrypted authentication
                </span>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}

/* login closed */