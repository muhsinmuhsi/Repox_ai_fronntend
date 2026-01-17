"use client"
import React, { useEffect, useState } from 'react'
import axios  from 'axios'

const page = () => {
    const [title,setTitle]=useState(" ")
    const [discription,setDiscription]=useState('')
    const [status,setStatus]=useState('')


    const handleSubmit = (e:any) => {
    e.preventDefault();
    console.log({title,discription,status});
  };


  return (
    <div className=''>
      <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
      <label>Title</label>
      <br />
      <input type="text" className='bg-neutral-secondary-medium border border-default-medium'/>
      <br />
      <label htmlFor="">Discription</label>
      <br />
      <input type="text" className='bg-neutral-secondary-medium border border-default-medium' />
      <br />
      <label htmlFor="">status</label>
      <br />
      <input type="text" className='bg-neutral-secondary-medium border border-default-medium' />   
      </form>
      
    </div>
  )
}

export default page
