import React from 'react'

const Hero = () => {
  return (
    <div>
      <section className='bg-[#f8f7f4] flex justify-around h-[calc(100vh-4rem)] items-center rounded-4xl'>
        <div>
            <h1 className='hero-title text-8xl '>I'M A FRONT-END <br /> DEVELOPER</h1>
            <p>Passionate about building beautiful and functional web experiences</p>
        </div>

        <div className='border-4 border-white rounded-3xl shadow-xl overflow-hidden'>
            <img src="../public\photo_2026-06-22_21-05-22-removebg-preview.png" alt="" className=''/>
        </div>
      </section>
    </div>
  )
}

export default Hero
