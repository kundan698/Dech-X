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
            toast.error(res.data.message)
             return
          }
          else{
            toast.success(res.data.message)
            
            console.log("OTP Verified Successfully")
            setOtpDatas(res.data)
            setModalData(true)
            setMessage(res.data.message1)
            setLoginToken(res.data.token)
            window.alert(res.data.message1)
          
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
      else if(value.otp.length<7){
          error.otp = 'OTP must be 6 digits!'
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
            toast.error(res.data.message)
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
                    <img src="https://img.freepik.com/free-photo/clothes-laptop-bed-arrangement-high-angle_23-2149726124.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='h-full p-3'/>
                </div>

                <div>
                <div className='p-4'>
                     <h2 className='text-center uppercase font-bold text-[20px] mt-[20%]'>Enter OTP</h2>
                     <p className='text-center text-[14px] text-[#111111]'>We have sent an OTP to your registered email address <span className='text-[#0f0f0f]'>{getEmail}</span></p>
                      
                      { <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.otp}</p>}
                      <form action="" onSubmit={FindOTP}>
                          <div className="flex shadow-[0px_0px_10px_2px_#ccc_inset]  items-center mt-2 mb-4 h-12 pl-3 border border-slate-300  focus-within:ring focus-within:ring-[#0c0c0c] transition-all overflow-hidden">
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
                    <img src="https://img.freepik.com/free-photo/clothes-laptop-bed-arrangement-high-angle_23-2149726124.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='h-full '/>
                </div>

                <div>
                <div className='p-4'>
                     <h2 className='text-center uppercase font-bold text-[20px] mt-[20%]'>Login or Signup</h2>
                     <p className='text-center text-[12px] text-[#93959c]'>Unlock coupons, profile and much more</p>

                     <form action="" onSubmit={Insert_Data}>
                           <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.email}</p>
                         <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300 shadow-[0px_0px_10px_2px_#ccc_inset]  focus-within:ring focus-within:ring-[#1fae24] transition-all overflow-hidden">
                      <span className='text-[#2b8c0a]'>Email</span>
                    <input  onChange={ChangeUser} value={getDatas.email} name='email' type='text' className="h-full px-2 w-full outline-none bg-transparent" placeholder=""  />

                    
                    
                         </div>
                          <p className='text-[#e16e50] uppercase ani text-[12px] font-bold'>{getError.password}</p>

                         <div className="flex shadow-[0px_0px_10px_2px_#ccc_inset] items-center mt-2 mb-4 h-12 pl-3 border border-slate-300  focus-within:ring focus-within:ring-[#1fae24] transition-all overflow-hidden">
                      <span className='text-[#35b70a]'>Key</span>
                    <input  onChange={ChangeUser} value={getDatas.password} name='password' type='text' className="h-full px-2 w-full outline-none bg-transparent" placeholder=""  />

                    
                    
                         </div>
                  

                  

                    <button> </button>
                   
                
                       { <button type='submit' className="px-8 text-[20px] table uppercase  mx-auto py-2.5 text-center text-white bg-[#57ff0f] p-3 font-medium sub cursor-pointer w-[350px]">{getLoading.length==1  ? 'loading' : 'Login'}</button>}
                       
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
