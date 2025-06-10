import Navbar from '@/components/layout/navbar'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Qr = () => {
  return (
    <div>
      <Navbar title="QR Management" />
      <div className="p-8 pr-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-md font-semibold text-gray-800">QR Code Generator</h2>
          <Link href="/order/create">
          <Button
            className="bg-primary flex items-center gap-2 rounded-xl text-white"
          >
            <Plus />
            Generate a QR Code
          </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Qr
