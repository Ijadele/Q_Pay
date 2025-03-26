import AuthLayout from '@/components/auth/auth-layout'
import React from 'react'
import ForgetForm from './forget-form'

const ForgotPassword = () => {
  return (
    <div>
      <AuthLayout imageUrl='/image/asking-question.svg'>
          <ForgetForm />
      </AuthLayout>
      <div>
      <p className="w-full bg-white px-18 pb-10 text-[#1B1F26B8]">
        Terms of use &amp; Privacy Policy.
      </p>
      </div>
    </div>
  )
}

export default ForgotPassword
