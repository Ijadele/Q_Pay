import Verification from '@/components/auth/verification'
import { Button } from '@/components/ui/button'
import React from 'react'

const Recovery = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center max-w-sm">
      <Verification 
        title="Recovery Email Sent!"
        subtext="Please check your email for next steps to reset your password."
      />
        <div className="mt-4">
          <Button className='bg-orange-500 text-white px-16' aria-label="Contact Support">
            Contact Support
          </Button>
        </div>
    </div>
    </section>
  )
}

export default Recovery
