import React from 'react'

export const New1 = () => {
  const cur = "cursor-pointer"
  const name = prompt("ENTER YOUR NAME PLEASE")
  return (
    // screen div
    <div className='shrink-6  h-screen w-screen max-w-screen md:lg:max-w-screen  grid grid-cols-1 grid-rows-6  md:grid-cols-10 md:grid-rows-10 bg-white'>
      

      {/*LOGO div */}
      <div className=' row-span-1 col-span-1 bg-white text-center font-bold content-center text-[40px]
      // responsive
      md:row-span-2 md:col-span-3 md:bg-white md:content-center md:text-center md:text-[40px]'>
        <h1>Welcome  {name}!!!</h1>
        
      </div>
       

       {/* Starting div 1 * 1 */}
      <div className=' row-span-1   lg:row-span-1 lg:col-span-7 content-center justify-items-center'>
        <nav className=' list-none flex gap-2  md:flex md:gap-23 font-bold   md:text-[17px] text-green-700 items-center'>
          <li className={`${cur}`}>Menu</li>
          <li className={`${cur}`}>Services</li>
          <li className={`${cur}`}>Designs</li>
          <li className={`${cur}`}>Products</li>
          <p className='text-white text-center bg-green-700 w-[7rem] h-[2rem] 
          hover:bg-cyan-200  
          hover:text-black text-[18px] font-semibold cursor-pointer 
           hover:shadow-[0px_0px_10px_2px_rgba(0,_255,_255,_0.7)] rounded-[20px]
          transition duration-300 ease-in-out hover:scale-110'>Messages</p>
        </nav>
      </div>

       
      
      <div className=' row-span-1 col-start-1 md:row-span-1 md:col-span-7  md:bg-white md:content-center content-center justify-items-center md:justify-items-center font-bold text-[17px]'>
        <nav className='justify-center-safe list-none flex gap-2 md:gap-10 cursor-pointer '>
          <li>Details</li>
          <li>Templates</li>
          <li>Help</li>
          <li>Privacy</li>
          <li className='w-[7rem] h-[2rem]'>Policy</li>
        </nav>
      </div>


      <div className=' row-start-7 row-end-9 md:row-span-8 md:col-span-3   grid md:grid-cols-3 md:grid-rows-5  bg-neutral-900'>

        <div className=' row-start-7 row-end-8  md:row-span-3 md:col-span-3 text-white text-center md:content-center-safe space-10px'>
          <h1 className='text-[34px] font-bold md:p-6'>SOFT EXPIRIENCE</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <p className='md:p-10'>________________________________________</p>
          <button className='text-white text-center bg-green-700 p-2 rounded-2xl hover:bg-cyan-200 hover:text-black text-[18px] font-semibold cursor-pointer 
          hover:shadow-[0px_0px_10px_2px_rgba(0,_255,_255,_0.7)]
          transition duration-300 ease-in-out hover:scale-110'>Read More</button>
        </div>

        <div className='row-start-8 row-end-9 md:row-span-2 md:col-span-3  text-center text-white content-center-safe '>
          <h2 className='text-[18px] font-bold p-6'>Lorem ipsum dolor sit amet</h2>
          
          <button className='text-white text-center bg-green-700 p-2 rounded-2xl
          hover:bg-cyan-200 
          hover:text-black text-[18px] font-semibold cursor-pointer 
          hover:shadow-[0px_0px_10px_2px_rgba(0,_255,_255,_0.7)]
          transition duration-300 ease-in-out hover:scale-110'>Contact us</button>
        </div>
      </div>

      <div className=' row-start-4 row-end-7 md:row-span-8 md:col-span-7 bg-[url(furniture.jpeg)] bg-no-repeat bg-center bg-cover'>
      </div>

    </div>
    
  )
}
