'use client'

import Cookies from 'js-cookie'
import React, { createContext, useEffect, useState } from 'react'

export const SnitchContext = createContext()


export default function Context({children}) {


  let loginToken = Cookies.get('usertoken')
  let SignIn_Token = Cookies.get('signin_token')


  const [SignInToken,setSignInToken] =
  useState(SignIn_Token ? SignIn_Token : '')


  const [getLoginToken,setLoginToken] =
  useState(loginToken ? loginToken : '')



  // CART

  const [Cart,setCart] = useState([])


  useEffect(()=>{

    if(typeof window !== "undefined"){

      const cartData = localStorage.getItem("cart")

      if(cartData){
        setCart(JSON.parse(cartData))
      }

    }

  },[])



  useEffect(()=>{

    if(typeof window !== "undefined"){

      localStorage.setItem(
        "cart",
        JSON.stringify(Cart)
      )

    }

  },[Cart])






  // WISHLIST


  const [Wishlist,setWishlist] = useState([])


  useEffect(()=>{

    if(typeof window !== "undefined"){

      const wishlistData =
      localStorage.getItem("wishlist")


      if(wishlistData){

        setWishlist(
          JSON.parse(wishlistData)
        )

      }

    }


  },[])



  useEffect(()=>{

    if(typeof window !== "undefined"){

      localStorage.setItem(
        "wishlist",
        JSON.stringify(Wishlist)
      )

    }


  },[Wishlist])







  // ADDRESS


  const [getAddresses,setAddresses] =
  useState([])



  useEffect(()=>{


    if(typeof window !== "undefined"){


      const addressData =
      localStorage.getItem("address")


      if(addressData){

        setAddresses(
          JSON.parse(addressData)
        )

      }


    }


  },[])

  useEffect(()=>{


    if(typeof window !== "undefined"){


      localStorage.setItem(
        "address",
        JSON.stringify(getAddresses)
      )


    }


  },[getAddresses])








  // COOKIES


  useEffect(()=>{


    if(getLoginToken){

      Cookies.set(
        "usertoken",
        getLoginToken
      )

    }


  },[getLoginToken])

  useEffect(()=>{


    if(SignInToken){

      Cookies.set(
        "signin_token",
        SignInToken
      )

    }

  },[SignInToken])

  const DeliverData = {
    Cart,
    setCart,

    Wishlist,
    setWishlist,

    getAddresses,
    setAddresses,

    getLoginToken,
    setLoginToken,

    SignInToken,
    setSignInToken

  }
  return (

    <SnitchContext.Provider value={DeliverData}>

      {children}

    </SnitchContext.Provider>

  )

}