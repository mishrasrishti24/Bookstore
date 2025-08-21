import React from 'react';
import Cards from "../components/Cards";
import axios from "axios"
import{Link }from "react-router-dom"
import { useState,useEffect } from 'react';
function Course() {
  const [book,setBook]=useState([])
  useEffect(()=>{
    const getBook =async()=>{
      try {
        const res=await axios.get("http://localhost:4001/book");
        console.log(res.data)
        setBook(res.data)
      } catch (error) {
        console.log(error)
      }
    }
    getBook();
  },[])
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
  <div className='mt-40 items-center justify-center text-center '>
    <h1 className='text-2xl  md:text-4xl'>
        We are delighted to have <span className='text-pink-500'> u..</span>
    </h1>
    <p className='mt-8'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis voluptatum nisi as
        pernatur quae esse tenetur, dolor hic dolores. Necessitatibus accusamus cumque non debitis nisi repellendus!
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam amet illum reprehenderit distinctio
        , vitae voluptatem dignissimos possimus eligendi iure ipsa commodi perferendis dicta vel omnis!</p>
        <Link to="/" >
        <button className='bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 mt-6'>Back</button>
        </Link>
  </div>
  <div className='mt-12 grid grid-cols-1 md:grid-cols-4'>
    {
        book.map((item)=>(
            <Cards key={item.id} item={item}/>
        ))
    }
  </div>
    </div>
    </>
  )
}

export default Course