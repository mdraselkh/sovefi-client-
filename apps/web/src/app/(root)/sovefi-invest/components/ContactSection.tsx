import Image from 'next/image'
import React from 'react'

const ContactSection = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-12">
        <div className="flex flex-col items-center justify-center gap-1">
          <Image
            src="/call.png"
            alt="call"
            width={60}
            height={60}
            className="object-cover"
          />
          <p className="text-2xl text-text-graylight">Call us at</p>
          <p className="text-2xl text-text-gray">214-304-2970</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <Image
            src="/address.png"
            alt="address"
            width={60}
            height={60}
            className="object-cover"
          />
          <p className="text-2xl text-text-graylight">Find a location</p>
          <p className="text-2xl text-text-gray">Midland, Texas, USA</p>
        </div>
      </div>
  )
}

export default ContactSection