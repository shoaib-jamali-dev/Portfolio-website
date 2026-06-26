import React from 'react'

const Skills = () => {
  return (
    <div>
      <section className='pt-16 h-[60vh] rounded-b-4xl'>
      <div >
          <h1 className='text-6xl text-center font-extrabold'>MY SKILLS</h1>
      </div>

        <div className='flex flex-wrap gap-16 justify-center h-full items-center'>
            <div className='w-44 h-36 bg-[#f8f7f4] flex justify-center items-center flex-col shadow-xl rounded-2xl hover:scale-[1.05] duration-200'>
                <img src="../public\html.png" alt="" className='w-20 mb-2'/>
                <h2 className='font-bold text-center font-lg'>HTML</h2>
            </div>
            <div className='w-44 h-36 bg-[#f8f7f4] flex justify-center items-center flex-col  shadow-xl rounded-2xl hover:scale-[1.05] duration-200'>
                <img src="../public\css-3.png" alt="" className='w-20 mb-2'/>
                <h2 className='font-bold text-center'>CSS</h2>
            </div>
            <div className='w-44 h-36 bg-[#f8f7f4] flex justify-center items-center flex-col  shadow-xl rounded-2xl hover:scale-[1.05] duration-200'>
                <img src="../public\java-script.png" alt="" className='w-20 mb-2'/>
                <h2 className='font-bold text-center'>Javacript</h2>
            </div>
            <div className='w-44 h-36 bg-[#f8f7f4] flex justify-center items-center flex-col  shadow-xl rounded-2xl hover:scale-[1.05] duration-200'>
                <img src="../public\atom.png" alt="" className='w-20 mb-2'/>
                <h2 className='font-bold text-center'>React</h2>
            </div>
        </div>
      </section>
    </div>
  )
}

export default Skills
