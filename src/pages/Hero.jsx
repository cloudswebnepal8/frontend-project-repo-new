import React from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaTiktok } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex md:flex-row flex-col-reverse items-center justify-between min-h-screen bg-gray-500 text-white'>

      {/* left contents  */}
      <div className='text-center'>
        <h1 className='text-green-500 font-bold text-2xl uppercase'>Ajay Kumar Shrestha</h1>
        <h2 className='text-green-500 font-bold text-xl p-2'>Full Stack Developer</h2>
        <p className='text-gray-300 p-2'>I am a full stack developer from Nepal. I design and build highly scalable and responsive web application using Mongodb, Express , React and Nodejs.</p>
        <div className='flex gap-2 justify-center p-4'>
          <button className='bg-green-400  p-2 font-bold'>Download CV</button>

          <Link to="/contact">
            <button className='bg-green-400  p-2 font-bold'>Contact US</button>

          </Link>
        </div>
        {/* social contacts  */}
        <h1 className='p-2'>Connect with us</h1>
        <div className='flex gap-5 justify-center p-2'>
          <a href="https://www.facebook.com/" target='_blank'><FaFacebook className='font-bold text-2xl' /></a>
          <a href="https://www.facebook.com/" target='_blank'><FaInstagram className='font-bold text-2xl' /></a>
          <a href="https://www.facebook.com/" target='_blank'><FaTiktok className='font-bold text-2xl' /></a>
          <a href="https://github.com/cloudswebnepal8" target='_blank'><FaGithub className='font-bold text-2xl' /></a>
        </div>

      </div>

      {/* right image contents  */}
      <div>
        <img src="/bpic.jpg" alt="" className='md:h-82 h-55 rounded-full mt-10 md:mr-20 md:mb-30' />
      </div>
    </div>
  )
}

export default Hero