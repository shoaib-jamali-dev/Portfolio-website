import React from 'react'
import Button from '../Components/Button'

const Projects = () => {
  return (
    <div>
      <section className='bg-[#f8f7f4] min-h-screen p-8 rounded-4xl'>
   
               <h1 className='text-6xl text-center font-extrabold'>My Projects</h1>
   

        <div className='pb-6 h-full flex justify-center items-center gap-12 flex-wrap py-11'>
            <div className='flex flex-col w-64 h-76 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 cursor-pointer'>
             <div>
                   <img src="/2026-06-26_22-11-10.png" alt="" className='shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-2'>Facebook Clone</h2>
                <p className='font-light text-sm text-center'>Website consist of login , sign up and dashboard page</p>
             </div>
                
               <div className=' project-btn-container text-center mb-5 flex justify-center'>
                 <Button name="Visit Page" url="https://mellow-parfait-e2f076.netlify.app/"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/Facebook-Login-Page-Clone-" />
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 cursor-pointer'>
             <div>
                   <img src="/2026-06-26_23-29-10.png" alt="" className='shadow-md rounded-4xl'/>
                <h2 className='font-bold text-center text-2xl pt-2'>Background Flipper</h2>
                <p className='font-light text-sm text-center'>Change your background in one click</p>
             </div>
                
               <div className=' project-btn-container text-center mb-5 flex justify-center'>
                 <Button name="Visit Page" url="https://sage-twilight-4c6a1a.netlify.app/"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/Background-Color-Flipper-"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 cursor-pointer '>
             <div>
                   <img src="/2026-06-26_23-32-37.png" alt="" className=' h-40 w-full shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-2'>Password Generator</h2>
                <p className='font-light text-sm text-center'>Generate your random password</p>
             </div>
                
               <div className=' project-btn-container text-center flex justify-center'>
                 <Button name="Visit Page" url="https://elegant-chebakia-28d8be.netlify.app/"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/Random-Password-Generator"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 pb-8 cursor-pointer'>
             <div>
                   <img src="/2026-06-26_23-40-38.png" alt="" className='h-[70%] shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-5'>Food Ordering</h2>
                <p className='font-light text-sm text-center'>Only Navbar & Hero section</p>
             </div>
                
               <div className=' project-btn-container text-center pt-5 flex justify-center'>
                 <Button name="Visit Page" url="https://creative-fox-250e1e.netlify.app/"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/Food-App"/>
               </div>
            </div>
            <div className='flex flex-col w-64 h-80 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 pb-8 cursor-pointer'>
             <div>
                   <img src="/2026-07-07_03-50-49.png" alt="" className='h-[70%] shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-xl pt-5'>User Auth App</h2>
                <p className='font-light text-sm text-center'>Login Page, Sign up Page and dashboard</p>
             </div>
                
               <div className=' project-btn-container text-center pt-5 flex justify-center'>
                 <Button name="Visit Page" url="https://user-authentication-app-gamma.vercel.app/login"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/User-Authentication-App"/>
               </div>
            </div>

               <div className='flex flex-col w-64 h-72 border-4 border-white shadow-lg rounded-4xl justify-between hover:scale-[1.05] duration-200 cursor-pointer '>
             <div>
                   <img src="/2026-07-07_04-08-37.png" alt="" className='  w-full shadow-md rounded-4xl' />
                <h2 className='font-bold text-center text-2xl pt-2'>Gallery App</h2>
                <p className='font-light text-sm text-center'>Api Fetching using UseEffect Hook</p>
             </div>
                
               <div className=' project-btn-container text-center flex justify-center'>
                 <Button name="Visit Page" url="https://smit-projects-5nft-h3bsrk6oy-shoaib-jamali-devs-projects.vercel.app/"/>
                 <Button name= "Github Repo" url="https://github.com/shoaib-jamali-dev/SMIT-PROJECTS/tree/main/gallery-app"/>
               </div>
            </div>


        </div>
      </section>
    </div>
  )
}

export default Projects
