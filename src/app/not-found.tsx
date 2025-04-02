import Error from '@/components/auth/error'
import Verification from '@/components/auth/verification'
import { Button } from '@/components/ui/button'
import React from 'react'

const NotFound = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center max-w-sm">
      <Error
        title="Oh No! Error 404"
        subtext="Please check your email for Oops! That page seems to have taken a detour. Let us guide you back to your destination."/>
        <div className="mt-4">
          <Button className='bg-orange-500 text-white px-16' aria-label="Contact Support">
            Contact Support
          </Button>
        </div>
    </div>
    </section>
  )
}

export default NotFound
