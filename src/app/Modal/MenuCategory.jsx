'use client'
import React, { useState } from 'react'
import { HiOutlineX } from "react-icons/hi"
import { motion, AnimatePresence } from "framer-motion"
import 'animate.css'

import { MenuData, MenuTabData } from './MenuCategoryData'

export default function MenuCategory({ getMenu, setMenu }) {
  const [activeTab, setActiveTab] = useState('tab1')

  return (
    <AnimatePresence>
      {getMenu && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            onClick={() => setMenu(false)}
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="
              fixed top-0 left-0 z-[9999]
              h-screen w-[380px]
              bg-white/95 backdrop-blur-xl
              shadow-2xl border-r border-gray-200
              rounded-r-2xl overflow-hidden
            "
            role="dialog"
            aria-modal="true"
            aria-label="Product categories menu"
          >

            {/* Header */}
            <header className="relative p-4 border-b  bg-[#036e11]  text-white">
              <button
                onClick={() => setMenu(false)}
                aria-label="Close menu"
                className="
                  absolute left-4 top-2
                  bg-white/10 hover:bg-white/20
                  p-2 rounded-full transition-all duration-300
                "
              >
                <HiOutlineX className="text-[20px]" />
              </button>

              <h2 className="text-center font-bold uppercase tracking-wider text-sm">
                Categories
              </h2>
            </header>

            {/* Tabs */}
            <nav
              className="flex gap-3 px-4 py-4 overflow-x-auto "
              aria-label="Category tabs"
            >
              {MenuData.map((item) => (
                <motion.button
                  key={item.id}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    relative min-w-[110px] px-4 py-2 rounded-full text-xs font-semibold uppercase
                    transition-all duration-300
                    ${
                      activeTab === item.id
                        ? 'bg-[#0a0b0a] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {activeTab === item.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-black rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  {item.data}
                </motion.button>
              ))}
            </nav>

            {/* Content */}
            <section className="px-4 py-3 overflow-y-auto h-[calc(100vh-130px)]">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="
                  bg-gray-50 rounded-2xl p-4
                  shadow-inner border border-gray-100
                "
              >
                {MenuTabData[activeTab]}
              </motion.div>
            </section>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
