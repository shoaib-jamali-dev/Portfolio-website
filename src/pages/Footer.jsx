import React from 'react'

const Footer = () => {
  return (
    <div>
      <section className='flex p-12 bg-[#3E3E3E] text-white justify-around'>
        <div >
            <h1 className='cursor-pointer font-bold text-2xl'>Portfolio</h1>
        </div>

        <div >
            <h1 className='inline font-bold text-lg border-b-2 border-white'>Contact Me</h1>
            <ul className='flex flex-col gap-1 pt-3 cursor-pointer'>
                <li  className='hover:border-b-2 pb-1 duration-200'>shoaibjamali00k@gmail.com</li>
                <li  className='hover:border-b-2 pb-1 duration-200'>03040204415</li>
            </ul>
        </div>
        <div>
            <h1 className='inline font-bold text-lg border-b-2 border-white '>My Socials</h1>
            <ul className='flex flex-col gap-1 pt-3 text-center cursor-pointer'>
                <li className='hover:border-b-2 pb-1 duration-200'>Facebook</li>
                <li  className='hover:border-b-2 pb-1 duration-200'>X - Twitter</li>
                <li  className='hover:border-b-2 pb-1 duration-200'>Instagram</li>
                <li  className='hover:border-b-2 pb-1 duration-200'>Linkeldn</li>
            </ul>
        </div>


      </section>
    </div>
  )
}

export default Footer
