  /* "use client";

  import { usePathname } from "next/navigation";
  import { useEffect, useState } from "react";

  export default function TopLoader() {
    const pathname = usePathname();
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      setVisible(true);
      setProgress(20); // step 1

      const t1 = setTimeout(() => {
        setProgress(60); // step 2
      }, 200);

      const t2 = setTimeout(() => {
        setProgress(100); // step 3
      }, 500);

      const t3 = setTimeout(() => {
        setVisible(false); // hide after finish
        setProgress(0); // reset for next page
      }, 900);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, [pathname]);

    if (!visible) return null;

    return (
      <div className="fixed top-0 left-0 w-full h-[3px] z-50">
        <div
          className="h-full bg-[#08510d] transition-all duration-300 ease-out"
          style={{ width: progress + "%" }}
        />
      </div>
    );
  } */
'use client'
import React, { useEffect, useState } from 'react'

export default function PageLoader() {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing")

  useEffect(() => {
    const texts = [
      "Initializing",
      "Loading Assets",
      "Preparing Experience",
      "Almost Ready"
    ]

    let textIndex = 0
    const textInterval = setInterval(() => {
      textIndex = (textIndex + 1) % texts.length
      setLoadingText(texts[textIndex])
    }, 1200)

    let current = 0
    const interval = setInterval(() => {
      if (current < 95) {
        current += Math.random() * 15
        setProgress(Math.min(Math.floor(current), 99))
      } else {
        clearInterval(interval)
      }
    }, 300)

    return () => {
      clearInterval(interval)
      clearInterval(textInterval)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute w-[300px] h-[300px] bg-blue-100 rounded-full blur-3xl opacity-40 animate-pulse"></div>

      <div className="relative flex flex-col items-center gap-6">

        {/* Logo */}
        <div className="relative">
          <img
            src="https://www.dechx.in/cdn/shop/files/5.png?v=1740138541&width=270"
            alt="Loading"
            className="w-[150px] animate-[pulse_2s_infinite]"
          />

          {/* rotating ring */}
        
        </div>

        {/* Text */}
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-800">
            {loadingText}
            <span className="animate-pulse">...</span>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Please wait a moment
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-80 h-[10px] bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 relative transition-all duration-500"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
          </div>
        </div>

        {/* Percentage */}
        <p className="text-base font-bold text-gray-700">
          {progress}%
        </p>

        {/* Animated dots */}
        <div className="flex gap-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-boundce"></span>
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
        </div>
      </div>
    </div>
  )
}


