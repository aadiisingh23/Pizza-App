import React from 'react'
import Product from '../components/Products/Product'

const Home = () => {
  return (
    <>
    <div className='main container h-[90vh] w-screen'>
      <div className='flex justify-between items-center gap-[20px] h-full'>
        <div className="left">
        <p className='italic  text-[16px]'>Are you Hungery?</p>
        <h2 className='text-[60px]'>Don't Wait!</h2>
        <button className='btn'>Order Now</button>
      </div>
      <div className="right ">
        <img style={{width:'100%'}} src="../../../pizza.png" alt="" />
      </div>
      </div>
    </div>

    <div className='container  pb-24 flex flex-col gap-20'>
      <h2 className='text-[24px]'>Products</h2>
      <Product/>
      <Product/>
      <Product/>
      <Product/>
      <Product/>
    </div>
    </>
  )
}

export default Home