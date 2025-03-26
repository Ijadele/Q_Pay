import Image from 'next/image'
import React from 'react'

interface SuccessMessage {
  title : string;
  subtext: string;
}

const Verification = ({ title, subtext } : SuccessMessage) => {
  return (
    <div>
        {/* Success Icon */}
        <Image
          src="/image/IconContainer.svg"
          alt="Success Icon"
          width={120}
          height={120}
          quality={100}
          className="mx-auto"
        />

        {/* Success Message */}
        <h1 className="text-xl font-medium text-[#000501] mt-4">
          {title}
        </h1>

        {/* Subtext */}
        <p className="text-sm text-[#1B1F26] opacity-72 mt-2">
          {subtext}
        </p>
      </div>
  )
}

export default Verification;