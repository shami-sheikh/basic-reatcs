import React from 'react'
import { useParams } from 'react-router-dom'
function User() {
    const {UserId}=useParams()
  return (
    <div className='flex justify-center text-center '>
<div className='text-gray-700 bg-gray-500 py-5 w-[50%] text-xl rounded-lg'>
          user:{UserId}
</div>
    </div>
  )
}

export default User
