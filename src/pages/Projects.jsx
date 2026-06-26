import React from 'react'
import Button from '../Components/Button'

const Projects = () => {
  return (
    <div>
      <section className='bg-[#f8f7f4] min-h-screen p-8 rounded-4xl'>
   
               <h1 className='text-6xl text-center font-extrabold'>My Projects</h1>
   

        <div className='pb-6 h-full flex justify-center items-center gap-12 flex-wrap py-11'>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 '>
             <div>
                   <img src="../2026-06-26_22-11-10.png" alt="" className='shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-2'>Facebook Clone</h2>
                <p className='font-light text-sm text-center'>Website consist of login , sign up and dashboard page</p>
             </div>
                
               <div className=' project-btn-container text-center mb-5'>
                 <Button name="Visit Page" url="https://mellow-parfait-e2f076.netlify.app/"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200'>
             <div>
                   <img src="../public\2026-06-26_23-22-42.png" alt="" className='shadow-md rounded-4xl'/>
                <h2 className='font-bold text-center text-2xl pt-2'>Weather App</h2>
                <p className='font-light text-sm text-center'>Check your weather in real time</p>
             </div>
                
               <div className=' project-btn-container text-center mb-5'>
                 <Button name="Visit Page" url="https://bright-strudel-5312e1.netlify.app/"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200'>
             <div>
                   <img src="../public\2026-06-26_23-29-10.png" alt="" className='shadow-md rounded-4xl'/>
                <h2 className='font-bold text-center text-2xl pt-2'>Background Flipper</h2>
                <p className='font-light text-sm text-center'>Change your background in one click</p>
             </div>
                
               <div className=' project-btn-container text-center mb-5'>
                 <Button name="Visit Page" url="https://sage-twilight-4c6a1a.netlify.app/"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 '>
             <div>
                   <img src="../public\2026-06-26_23-32-37.png" alt="" className=' h-40 w-full shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-2'>Password Generator</h2>
                <p className='font-light text-sm text-center'>Generate your random password</p>
             </div>
                
               <div className=' project-btn-container text-center'>
                 <Button name="Visit Page" url="https://elegant-chebakia-28d8be.netlify.app/"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 pb-8'>
             <div>
                   <img src="../public\2026-06-26_23-40-38.png" alt="" className='h-[70%] shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-5'>Food Ordering</h2>
                <p className='font-light text-sm text-center'>Only Navbar & Hero section</p>
             </div>
                
               <div className=' project-btn-container text-center pt-5'>
                 <Button name="Visit Page" url="https://creative-fox-250e1e.netlify.app/"/>
               </div>
            </div>
        </div>
      </section>
    </div>
  )
}

export default Projects
