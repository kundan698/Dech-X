'use client'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'

export default function Page() {

  const [openSections, setOpenSections] = useState([])
  const [selectedFilters, setSelectedFilters] = useState({
    color: [],
    size: [],
    brand: [],
    price: [0, 5000]
  })

  const [getTopData, setTopData] = useState([])
  const [path, setPath] = useState('')
  const [loading, setLoading] = useState(true)

  const Param = useParams()
  const slug = Param.slug

  let [getTrue,setTrue] = useState(false)
  let [wait,setWait] = useState(false)

  /* ---------------- FETCH ---------------- */
  useEffect(() => {
    setLoading(true)
    axios.get(`http://localhost:4444/websites/top-products/find-top-product/${slug}`)
      .then(res => res.data)
      .then(final => {
        if (final.status === 1) {
          setTopData(final.data)
          setPath(final.path)
          setWait(true)
        }
        else{
           setInterval(()=>{
              setTrue(true)
           },8000)
        }
      })
      .finally(() => setLoading(false))
  }, [slug])

  /* ---------------- DYNAMIC FILTER ---------------- */
  const dynamicFilters = useMemo(() => {

    let colors = new Set()
    let sizes = new Set()
    let brands = new Set()

    getTopData.forEach(item => {
      item.Color?.forEach(c => colors.add(c))
      item.Size?.forEach(s => sizes.add(s))
      if (item.Brand) brands.add(item.Brand)
    })

    return {
      color: [...colors],
      size: [...sizes],
      brand: [...brands]
    }

  }, [getTopData])

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredProducts = useMemo(() => {
    return getTopData.filter(product => {

      const colorMatch =
        selectedFilters.color.length === 0 ||
        product.Color.some(c => selectedFilters.color.includes(c))

      const sizeMatch =
        selectedFilters.size.length === 0 ||
        product.Size.some(s => selectedFilters.size.includes(s))

      const brandMatch =
        selectedFilters.brand.length === 0 ||
        selectedFilters.brand.includes(product.Brand)

      const priceMatch =
        product.price >= selectedFilters.price[0] &&
        product.price <= selectedFilters.price[1]

      return colorMatch && sizeMatch && brandMatch && priceMatch

    })
  }, [getTopData, selectedFilters])

  /* ---------------- HANDLERS ---------------- */
  const toggleSection = (i) => {
    setOpenSections(prev =>
      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
    )
  }

  const handleFilterChange = (type, value) => {
    setSelectedFilters(prev => {
      const exists = prev[type].includes(value)
      return {
        ...prev,
        [type]: exists
          ? prev[type].filter(v => v !== value)
          : [...prev[type], value]
      }
    })
  }


  let [getTrues,setTrues] = useState(false)

  useEffect(()=>{
      setInterval(()=>{
         setTrues(true)
      },6000)
  },[getTrues])


  let [Waiting,setWaiting] = useState(true)

  useEffect(()=>{
     if(Waiting==true){
       setInterval(function(){
          setWaiting(false)
       },1000)
     }
  },[Waiting])

  if(Waiting==true){
     return(
      <>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fff] ">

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

 
  



  /* ---------------- UI ---------------- */
  return (
    <div className='mt-[6%] mx-5'>
         {wait ? 

         <>

<div className='grid grid-cols-[280px_auto] gap-5'>

{/* FILTER PANEL */}
<div className='border rounded p-4 h-[85vh] overflow-y-auto sticky top-4 bg-white shadow-md'>

  <h2 className='text-xl font-semibold mb-4'>FILTERS</h2>

  {/* COLOR */}
  <div className='border-b'>
    <div onClick={() => toggleSection(0)} className='flex justify-between py-3 cursor-pointer'>
      COLOR <span>{openSections.includes(0) ? '-' : '+'}</span>
    </div>

    {openSections.includes(0) && dynamicFilters.color.map((c, i) => (
      <label key={i} className='flex gap-2 mb-2 cursor-pointer hover:scale-105 transition'>
        <input type='checkbox'
          checked={selectedFilters.color.includes(c)}
          onChange={() => handleFilterChange('color', c)}
        />
        {c}
      </label>
    ))}
  </div>

  {/* SIZE */}
  <div className='border-b'>
    <div onClick={() => toggleSection(1)} className='flex justify-between py-3 cursor-pointer'>
      SIZE <span>{openSections.includes(1) ? '-' : '+'}</span>
    </div>

    {openSections.includes(1) && dynamicFilters.size.map((s, i) => (
      <label key={i} className='flex gap-2 mb-2 cursor-pointer hover:scale-105 transition'>
        <input type='checkbox'
          checked={selectedFilters.size.includes(s)}
          onChange={() => handleFilterChange('size', s)}
        />
        {s}
      </label>
    ))}
  </div>

  {/* BRAND */}
  <div className='border-b'>
    <div onClick={() => toggleSection(2)} className='flex justify-between py-3 cursor-pointer'>
      BRAND <span>{openSections.includes(2) ? '-' : '+'}</span>
    </div>

    {openSections.includes(2) && dynamicFilters.brand.map((b, i) => (
      <label key={i} className='flex gap-2 mb-2 cursor-pointer hover:scale-105 transition'>
        <input type='checkbox'
          checked={selectedFilters.brand.includes(b)}
          onChange={() => handleFilterChange('brand', b)}
        />
        {b}
      </label>
    ))}
  </div>

  {/* PRICE */}
  <div className='border-b'>
    <div onClick={() => toggleSection(3)} className='flex justify-between py-3 cursor-pointer'>
      PRICE <span>{openSections.includes(3) ? '-' : '+'}</span>
    </div>

    {openSections.includes(3) && (
      <div className='pb-4'>

        <div className='flex gap-2 mb-3'>
          <input
            type='number'
            value={selectedFilters.price[0]}
            onChange={(e) =>
              setSelectedFilters(prev => ({
                ...prev,
                price: [Number(e.target.value), prev.price[1]]
              }))
            }
            className='border p-1 w-full'
          />

          <input
            type='number'
            value={selectedFilters.price[1]}
            onChange={(e) =>
              setSelectedFilters(prev => ({
                ...prev,
                price: [prev.price[0], Number(e.target.value)]
              }))
            }
            className='border p-1 w-full'
          />
        </div>

        <input
          type='range'
          min={0}
          max={5000}
          value={selectedFilters.price[1]}
          onChange={(e) =>
            setSelectedFilters(prev => ({
              ...prev,
              price: [prev.price[0], Number(e.target.value)]
            }))
          }
          className='w-full'
        />

      </div>
    )}
  </div>

</div>

{/* PRODUCTS */}
<div>

  <h1 className='text-2xl font-bold mb-5'>
    Products ({loading ? '...' : filteredProducts.length})
  </h1>

  {/* SKELETON */}
  {loading ? (
    <div className='grid grid-cols-4 gap-4'>
      {[...Array(8)].map((_, i) => (
        <div key={i} className='animate-pulse border p-3'>
          <div className='h-[180px] bg-gray-200 mb-2'></div>
          <div className='h-4 bg-gray-200'></div>
        </div>
      ))}
    </div>
  ) : (

    <div className='grid grid-cols-4 gap-4'>

     {filteredProducts.length>=1 ? 


filteredProducts.map((item, index) => (
<div key={index} className='border rounded hover:shadow-xl transition hover:-translate-y-1'>

<Link href={`/Products/top-product-details/${item._id}`}>
<img src={path + item.ProductImage}
className='w-full h-[220px] object-cover cursor-pointer' />
</Link>

<div className='p-3'>
<h3>{item.ProductName}</h3>

<p className='text-sm text-gray-500'>
{item.Brand}
</p>

<p className='text-sm text-gray-500'>
{item.Color.join(', ')} | {item.Size.join(', ')}
</p>

<p className='font-semibold mt-2'>₹{item.price}</p>
</div>

</div>
))

      
     :


     <>
      
       {getTrues ? 

       <>

        <h4 className=''>Data not found..</h4>
       
       
       </>
       :

       <>

        <p>Please wait...</p>
       
       </>

       
      
       }
     
     </>
     
     }

    </div>
  )}

    {getTrue==true ? <><p className='mt-[20%] text-center text-[#5a5656]'>Oops?.. Result Not found</p></> : ''}
</div>
</div>
          
         
         </>

         :


         <>
           <p>please wait..</p>
         </>
         
         
         
         }
      
    </div>
  )
}