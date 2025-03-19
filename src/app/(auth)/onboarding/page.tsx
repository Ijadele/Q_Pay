import Image from 'next/image'
import React from 'react'

const Onboarding = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center max-w-sm">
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
          Account created successfully!
        </h1>

        {/* Subtext */}
        <p className="text-sm text-[#1B1F26] opacity-72 mt-2">
          Welcome aboard! Start your business payment journey with Qore.
        </p>
      </div>
    </section>
  )
}

export default Onboarding;