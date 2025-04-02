import Image from 'next/image'
import React from 'react'

interface ErrorMessage {
    title : string;
    subtext: string;
  }

const Error = ({ title, subtext } : ErrorMessage )=> {
  return (
    <div>
       {/* Error Icon */}
        <Image
          src="/image/error.svg"
          alt="Error Icon"
          width={500}
          height={500}
          quality={100}
          className="mx-auto"
        />
      
        {/* Error Message */}
        <h1 className="text-3xl font-medium text-[#000501] mt-4">
          {title}
        </h1>

        {/* Subtext */}
        <p className="text-md text-[#1B1F26] opacity-72 mt-2">
          {subtext}
         </p>
    </div>
  )
}

export default Error
