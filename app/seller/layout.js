import React from 'react'
import Sidebar from '@/components/seller/Sidebar'

function Layout() {
  return (
    <div className='flex w-full bg-white'>
        <Sidebar />
        {children}
    </div>
  )
}

export default Layout