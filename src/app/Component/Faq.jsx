'use client'
import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";



export default function Faq() {
     const [getAccordion,setAccordion] = useState(null)
  return (
    <div>
         {FaqData.map((items,index)=>{
             return(
                <div className='py-2 mt-3 border-b-1 border-solid border-[#ccc]'>
           <button onClick={()=>setAccordion(items.id)} type='button' className='flex justify-between items-center w-full'>
              <span className='uppercase text-l'>{items.names}</span>
               {getAccordion==items.id ? <FaMinus  className={`text-[18px] text-[#706e6e]  transition origin-center transform duration-200 ease-out ${getAccordion ? 'rotate-180 transform duration-[1s] ease-out' :'rotate-0 transform duration-[1s] ease-out'}`}/>  : <FaPlus  className={`text-[18px] text-[#706e6e] transition origin-center transform duration-200 ease-out  ${getAccordion ? 'rotate-180 transform duration-[1s] ease-out' :'rotate-0 transform duration-[1s] ease-out'}`}/> 
}
              
    
           </button>
           <div>
            <div className={`overflow-hidden transition-all duration-100 grid ease-in-out ${getAccordion==items.id ?  'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                 <p className='overflow-hidden'>{items.ans}</p>
            </div>
           </div>
        </div>
             )
         })}
       

        
    </div>
  )
}

const FaqData = [
    {id:'1',names:'delivery time', ans:(
        <>
         <div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores incidunt nihil laudantium veritatis? Et explicabo molestias distinctio perspiciatis, sed unde obcaecati quae quod, saepe laborum vel officiis magnam? Omnis, adipisci.
            Numquam, ducimus ex architecto quod veniam at omnis in quasi, fugit iusto impedit voluptates nulla consectetur. Placeat deserunt dolores, ipsum eaque sit fugiat facilis enim fugit excepturi voluptatibus, possimus vel?</p>
         </div>
        
        </>
    )},
    {id:'2',names:'category', ans: 'this is the ans2'},
    {id:'3',names:'size', ans: 'this is the ans3'},
    {id:'4',names:'color', ans: 'this is the ans4'},
    {id:'5',names:'pattern', ans: 'this is the ans5'},
    {id:'6',names:'fit', ans: 'this is the ans6'},
    {id:'7',names:'material', ans: 'this is the ans7'},
    {id:'8',names:'collar', ans: 'this is the ans8'},
    {id:'9',names:'sleeves', ans: 'this is the ans9'},
    {id:'10',names:'price', ans: 'this is the ans10'},
    

]
