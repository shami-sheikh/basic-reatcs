import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
  const data=useLoaderData()
  // const [data,setdata]=useState([])
  // useEffect(() => {
  //  fetch('https://api.github.com/users/shami-sheikh')
  //  .then(response=>response.json())
  //  .then(data=>{
  //   setdata(data)
  //  })
  // }, [])
  
  return (
    <div className='flex flex-col   text-xl'>
      <div className='flex py-5  justify-center text-center gap-10 p-4 bg-gray-700 text-white'>
       <h1 className=''>
        Github Id:  {data.id}
      </h1>
        <h1 className=''>
        Github followers: {data.followers}
      </h1>
      
      </div>
      <div className='flex justify-center py-4 rounded-lg'>
<img src={data.avatar_url} alt="git photo" width={300} />
</div>
    </div>
  )
}
export const Githubloader= async()=>{
const response= await fetch('https://api.github.com/users/shami-sheikh')
return response.json()
}
  

export default Github
