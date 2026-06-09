

export const AccountTabsData = [
       {id:'tab1', tabName:'overview', link:'overview'},
       {id:'tab2', tabName:'profile',link:'profile' },
       {id:'tab3', tabName:'orders', link:'orders'},
       {id:'tab4', tabName:'wishlist',link:'wishlist' },
       {id:'tab5', tabName:'addresses', link:'addresses' },
       {id:'tab6', tabName:'refund', link:'refund'},
       {id:'tab7', tabName:'gift cards',link:'gift-cards' },
       {id:'tab8', tabName:'rate and review', link:'rate-and-review'},
       {id:'tab9', tabName:'store near me', link:'store-near-me'},
       {id:'tab10', tabName:'switch to plus store', link:'switch-to-plus-store'},
       {id:'tab11', tabName:'create and earn', link:'create-and-earn' },
       {id:'tab12', tabName:'settings', link:'settings'},
       {id:'tab13', tabName:'online ordering help', link:'online-ordering-help'},
   
]

export const StoresOnline = [
    {id:'data1', dataname:'online'},
    {id:'data2', dataname:'in store'},
]


 

export const AllTab_Datas$_Account = {
     tab2:(
        <>

         <div className="animate__animated animate__fadeIn">
             <div>
                 <h5 className="text-center uppercase mb-3 font-bold">profile</h5>
             </div>
           <div>
             <div className="border-1 max-w-[700px] mb-2 mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                <p className="text-[14px] text-[#7f838c]">kundan</p>
             </div>
              <div className="border-1 max-w-[700px] mb-2 mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                <p className="text-[14px] text-[#7f838c]">+91-9693627042</p>
             </div>
             <div className="border-1 max-w-[700px] mx-auto border-solid border-[#ccc] bg-[#f3f4f6] p-2 ">
                <p className="text-[14px] text-[#7f838c]">kundankkumar146@gmail.com</p>
             </div>
           </div>
            <div className="max-w-[700px] mx-auto">
                 <h5 className="text-center uppercase mb-3 mt-5 font-bold">other details</h5>
                   
                   <label htmlFor="" className="block">Date of birth</label>
                  <div className=" text-sm max-w-[700px] mb-3 mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                  
            <input className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" />
            
        </div>
              <label htmlFor="" className="block">Annivarsary</label>
                  <div className=" text-sm max-w-[700px] mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                  
            <input className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" />
            
                 </div>

                 <label htmlFor="" className="block">Gender</label>
                  <div className=" text-sm max-w-[700px] mx-auto bg-white h-12 border pl-2 rounded border-gray-500/30 ">
                  
            <select className="px-2 w-full h-full outline-none max-[700px] mx-auto text-gray-500 bg-transparent" type="date" placeholder="date of birth" >
                 <option value="">select</option>
                 <option value="">Male</option>
                  <option value="">Female</option>
                   <option value="">Others</option>
               </select>
            
                 </div>

                 <div  className="button-bg mt-3  p-0.5     transition duration-300 hover:bg-[#90a4fd] active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table  mx-auto py-2.5 text-center uppercase text-white rounded-full font-medium ">
                    update
                </button>
            </div>
             </div>
         </div>
        
        </>
     ),
     tab4:(
        <>
          <div className="max-w-[400px] mx-auto animate__animated animate__fadeIn mt-[10%]">
               <h6 className="text-center font-bold uppercase p-4">Wishlist</h6>
             <div>
                 <img src="https://d1ukuhxlv0lfsa.cloudfront.net/app_assets/error_screens/empty_wishlist.png" alt=""  className="h-[150px] w-[150px] mx-[30%]"/>

                 <h4 className="text-[18px] text-center font-bold uppercase mt-3">YOUR WISHLIST IS EMPTY</h4>
                 <p className="text-[12px] text-center">Your style radar's primed and ready, but the wishlist whispers for some fashionable company.</p>

                 <div className="button-bg   p-0.5     transition duration-300 hover:bg-[#90a4fd] active:scale-100">
                  <button type='submit' className="px-8 text-[20px] table  mx-auto text-center uppercase text-white rounded-full font-bold py-2.5 ">
                    start shopping
                </button>
            </div>
             </div>
         </div>
        </>
     )

}