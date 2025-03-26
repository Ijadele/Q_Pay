import Verification from '@/components/auth/verification'
import React from 'react'

const Onboarding = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center max-w-sm">
      <Verification 
      title='Account created successfully!'
      subtext='Welcome aboard! Start your business payment journey with Qore.'/>
      </div>
    </section>
  )
}

export default Onboarding
