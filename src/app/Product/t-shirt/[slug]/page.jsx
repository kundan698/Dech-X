'use client'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'
import { FaAngleRight } from "react-icons/fa6"

export default function Page() {
  const params = useParams()
  const slug = params.slug

  const [products, setProducts] = useState([])
  const [path, setPath] = useState('')
  const [openSections, setOpenSections] = useState([])
  const [filters, setFilters] = useState({
    size: [],
    color: [],
    maxPrice: 5000
  })

  const fetchProducts = async () => {
    const res = await axios.get(
      `http://localhost:4444/websites/t-shirt-product/find-t-shirt-product/${slug}`
    )

    if (res.data.status === 200) {
      setProducts(res.data.Product_Data)
      setPath(res.data.path)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [slug])

  const toggleSection = (index) => {
    setOpenSections(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const handleCheckbox = (type, value) => {
    setFilters(prev => {
      const exists = prev[type].includes(value)
      return {
        ...prev,
        [type]: exists
          ? prev[type].filter(item => item !== value)
          : [...prev[type], value]
      }
    })
  }

  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      const sizeMatch =
        filters.size.length === 0 ||
        filters.size.includes(item.Size)

      const colorMatch =
        filters.color.length === 0 ||
        filters.color.includes(item.Color)

      const priceMatch =
        Number(item.Price || 0) <= filters.maxPrice

      return sizeMatch && colorMatch && priceMatch
    })
  }, [products, filters])

  const filterSections = [
    {
      title: 'SIZE',
      key: 'size',
      options: ['S', 'M', 'L', 'XL']
    },
    {
      title: 'COLOR',
      key: 'color',
      options: ['Black', 'White', 'Blue', 'Red']
    }
  ]

  return (
    <div className='mt-[5%]'>
      <img
        src='https://cdn.shopify.com/s/files/1/0420/7073/7058/files/shop_your_size2_1.jpg?v=1773041954'
        className='w-full'
      />

      <div className='grid grid-cols-[20%_auto] mt-4 gap-4'>

        {/* LEFT FILTER */}
        <div className='border rounded-2xl p-4 h-[85vh] overflow-y-auto sticky top-2'>
          {filterSections.map((section, index) => (
            <div key={index} className='border-b py-3'>
              <div
                onClick={() => toggleSection(index)}
                className='flex justify-between cursor-pointer'
              >
                <h3>{section.title}</h3>
                <span>{openSections.includes(index) ? '-' : '+'}</span>
              </div>

              {openSections.includes(index) && (
                <div className='mt-3'>
                  {section.options.map((option, i) => (
                    <label key={i} className='block mb-2'>
                      <input
                        type='checkbox'
                        className='mr-2'
                        checked={filters[section.key].includes(option)}
                        onChange={() =>
                          handleCheckbox(section.key, option)
                        }
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* PRICE */}
          <div className='py-4'>
            <h3 className='mb-3'>PRICE</h3>
            <input
              type='range'
              min='0'
              max='5000'
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  maxPrice: Number(e.target.value)
                })
              }
              className='w-full'
            />
            <p>₹200 - ₹{filters.maxPrice}</p>
          </div>

          <button
            onClick={() =>
              setFilters({
                size: [],
                color: [],
                maxPrice: 5000
              })
            }
            className='bg-black text-white w-full py-2 rounded'
          >
            CLEAR FILTER
          </button>
        </div>

        {/* RIGHT PRODUCT */}
        <div>
          <h1 className='text-sm flex items-center gap-1 uppercase mb-4'>
            <Link href='/' className='text-green-700 underline'>
              Home
            </Link>
            <FaAngleRight />
            {slug}
          </h1>

          <div className='grid grid-cols-4 gap-4'>
            {filteredProducts.map((item, index) => (
              <div key={index} className='border rounded'>
                <Link href={`/Product/t-shirt-details/${item._id}`}>
                  <img
                    src={path + item.ProductImage}
                    className='h-[300px] w-full object-cover'
                  />
                </Link>

                <div className='p-3'>
                  <h2 className='font-semibold'>{item.ProductName}</h2>
                  <p className='text-sm'>{item.Color}</p>
                  <p className='font-bold text-green-700'>₹{item.Price}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <h2 className='text-center mt-10'>No products found</h2>
          )}
        </div>
      </div>
    </div>
  )
}

