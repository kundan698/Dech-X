'use client'
import 'animate.css';
import { useState } from 'react';
export const ProductGallery = [
    {id:'tab1', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80'},
    {id:'tab2', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_2.jpg?v=1758735448&quality=80'},
    {id:'tab3', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80'},
    {id:'tab4', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_3.jpg?v=1758735439&quality=80'},
    {id:'tab5', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_4.jpg?v=1758735438&quality=80'},
    {id:'tab6', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_5.jpg?v=1758735449&quality=80'},
    {id:'tab7', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_6.jpg?v=1758735439&quality=80'},
    {id:'tab8', image :'https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_7.jpg?v=1758735439&quality=80'},
]

export const GalleryData = {
     tab1:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80" alt="" className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),

     tab2:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80" alt="" className="animate__animated animate__fadeIn" />
         </div>
        
        </>
     ),
     tab3:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_1.jpg?v=1759576444&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
     tab4:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_3.jpg?v=1758735439&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
     tab5:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_4.jpg?v=1758735438&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
     tab6:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_5.jpg?v=1758735449&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
     tab7:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_6.jpg?v=1758735439&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
     tab8:(
        <>

         <div>
             <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/4msd4035-03_7.jpg?v=1758735439&quality=80" alt=""  className="animate__animated animate__fadeIn"/>
         </div>
        
        </>
     ),
}

export const AccordionData = [
    {id:'tab1',accrdionName: 'details'},
    {id:'tab2',accrdionName: 'review'},
    {id:'tab3',accrdionName: 'delivery'},
    {id:'tab4',accrdionName: 'returns'},
    



]
export const AccoudionTabs = {

    tab1:(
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
     tab2:(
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



const ReviewData = [
    {style:'style review', id:'tabs1'},
    {style:'Category review', id:'tabs2'},
]

const LiveReviewesData = {
     tabs1:(
        <>
         <div>
            <h5>Welcome to Review Data</h5>
         </div>
        </>
     )
}


export const faqs = [
        {   id:'1',
            question:'details',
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
        {    id:'2',
            question: "review",
             answer: (
                <>
                  <div>
                     <div className='flex justify-center items-center gap-5'>
                         {ReviewData.map((items,index)=>{
                             return(
                               < >
                                <div>
                                   <h5 >{items.style}</h5>
                                </div>
                               
                               </>
                             )
                         })}
                        
                     </div>
                  </div>
                </>
            ),
        },
        {   id:'3',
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
        {   id:'4',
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

export const SizeChart = [
    {id:'tab1',size:'s'},
     {id:'tab2',size:'m'},
      {id:'tab3',size:'l'},
       {id:'tab4',size:'xl'},
        {id:'tab5',size:'xxl'},
]