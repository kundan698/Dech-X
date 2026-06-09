'use client'
import React from 'react'
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
export default function Accourdion({ele,onClick,isOpen}) {
  return (
    <div onClick={onClick} className='border-b-1 border-solid border-[#ccc] mb-4 mt-3 shad  last:border-b-1 overflow-hidden'>
        <div className='flex justify-between gap-5 items-start  mx-auto  py-4 p-3 '>
        <h1 className='uppercase'>{ele.question}</h1>
        <p className={`${isOpen ? "rotate-180  text-[30px]" : "ease-in-out   duration-500  text-[30px]"}`}>{isOpen ? <CiCircleMinus />
 : <CiCirclePlus />
        }</p>
        </div>
         <p className={`text-lg opacity-75 ease-in-out duration-200 max-h-0 ${isOpen ? "max-h-full p-3" : "max-h-0"}`}>{ele.answer}</p>
    </div>
  )
}