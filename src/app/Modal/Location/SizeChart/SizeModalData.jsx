export const SizeTabs = [
    {id:'tab1', data : 'size chart'},
    {id:'tab2', data : 'how to measure'},
]

const AllSizeData = [
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},
     {sizes:'xs', chest:'36',length:'26', shoulder:'15.5', sleeve:'8'},

]


export const SizeChartDatas = {
     tab1:(
        <>
         <div className="">
          <div
  className="relative p-4 flex flex-col w-full h-full overflow-scroll  bg-clip-border">
  <table className="w-full text-left table-auto min-w-max">
    <thead>
      <tr>
       <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
           
          </p>
        </td>
         
      <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
            chest
          </p>
        </td>
      <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
            length
          </p>
        </td>
       <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
            shoulder
          </p>
        </td>
       <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
            sleeve
          </p>
        </td>
      </tr>
    </thead>
    <tbody>
         {AllSizeData.map((items,index)=>{
             return(
               <tr>
        <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
           {items.sizes}
          </p>
        </td>
       <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
           {items.chest}
          </p>
        </td>
       <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
            {items.length}
          </p>
        </td>
        <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
           {items.shoulder}
          </p>
        </td>

        <td className="p-1 border-1 border-solid border-[#ccc]">
          <p className="block text-[12px] uppercase text-center ">
           {items.sleeve}
          </p>
        </td>
      </tr>
             )
         })}
      
     
    </tbody>
  </table>
</div>
         </div>
        </>
     ),
     tab2:(
        <>
         <div>
            <div className="flex justify-between">
                <div>
                    <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/t-shirt.front.jpg?v=1735902173" alt="" />
                </div>

                 <div>
                    <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/t-shirt.back.jpg?v=1735902174" alt="" />
                </div>

            </div>
         </div>
        </>
     )
}