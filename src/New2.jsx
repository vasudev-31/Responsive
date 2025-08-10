import React from 'react'

const New2 = () => {
  return (
    <div className='h-auto w-screen bg-white grid grid-cols-1 grid-rows-20 gap-2 lg:grid-cols-10 lg:grid-rows-10 lg:gap-4'>


        <div className='row-start-1 row-end-6 col-span-1 lg:row-span-3 lg:col-span-7 bg-white'>

            <div className='h-full flex flex-col gap-1.5 justify-center items-center-safe  lg:grid lg:grid-cols-6 lg:grid-rows-6 lg:gap-3 px-3.5 *:rounded-[7px] shadow-[0px_0px_10px_2px_#26C6DA] rounded-[20px] m-1.5'>

                <div className='sm:h-[15vh] sm:w-[40vh] h-[15vh] w-[50vh] lg:row-start-2 lg:row-end-6 lg:col-start-1 lg:col-end-3 bg-[url(bag1.jpg)] bg-center bg-cover 

                transition duration-300 ease-in-out hover:scale-103
                
                hover:shadow-shadow-[0px_0px_10px_2px_#26C6DA]'></div>

                <div className='sm:h-[15vh] sm:w-[40vh] h-[15vh] w-[50vh] lg:row-start-2 lg:row-end-6 lg:col-start-3 lg:col-end-5 bg-[url(bag2.jpg)] bg-center bg-cover 
                
                 transition duration-300 ease-in-out hover:scale-103
                
                hover:shadow-[0px_0px_10px_2px_#26C6DA]
                '></div>

                <div className='sm:h-[15vh] sm:w-[40vh] h-[15vh] w-[50vh] lg:row-start-2 lg:row-end-6 lg:col-start-5 lg:col-end-7  bg-[url(bag3.jpg)] bg-center bg-cover 
                
                 transition duration-300 ease-in-out hover:scale-103
                
                hover:shadow-[0px_0px_10px_2px_#26C6DA]
                '></div>

            </div>

        </div>


        <div className=' row-start-6 row-end-9 col-span-1 lg:row-span-4 lg:col-span-7 bg-white shadow-[0px_0px_10px_2px_#26C6DA] rounded-[10px]  lg:rounded-[10px] transition duration-300 ease hover:scale-103'>
            <div className='h-full lg:grid lg:grid-cols-8 lg:grid-rows-6 gap-3 content-center justify-items-center-safe '>
             
             <div className=' w-[50vh] lg:row-start-2 lg:row-end-6 lg:col-start-1 lg:col-end-4 bg-white content-center-safe text-center'>
                <h1 className='lg:text-[35px] font-bold text-cyan-900 '>Soft touch</h1>
                <p className='text-cyan-900'>Lorem ipsum dolor sit amet consectetur.</p>
             </div>

             <div className='h-[15vh]  w-[50vh]
              sm:w-[70vh] sm:h-[30vh] rounded-[10px]
              self-center-safe lg:row-start-1 lg:row-end-7 lg:col-start-4 lg:col-end-9  bg-[url(middle.jpg)] bg-center bg-cover lg:rounded-[10px] '></div>

            </div>
        </div>




        <div className= ' row-start-9 row-end-12 lg:row-span-3 md:col-span-7 items-center justify-items-center'>

            <div className='h-[25vh] w-[53vh]  bg-[url(bottom.jpg)] bg-bottom bg-cover  rounded-[20px] lg:h-full lg:w-full'></div>
        </div>




        <div className='row-start-12 row-end-13 text-2xl  lg:row-span-3 lg:col-span-3 lg:row-start-1 lg:row-end-4 lg:col-start-8 lg:col-end-full content-center justify-items-center lg:text-[45px] text-cyan-900 font-bold'>
            <h1>VARIES OF <br /> COLOURS</h1>
        </div>



        <div className='row-start-13 row-end-15 lg:row-span-3 lg:col-span-3 lg:row-start-4 lg:row-end-8 lg:col-start-8 col-end-full cursor-pointer'>

            <div className='text-center justify-center text-2xl md:text-[30px] font-bold text-cyan-900 p-1.5 md:p-4 '>
            <h1>Available colors in us</h1>
            </div>

            <div className='flex  flex-wrap gap-4 md:gap-9 justify-center'>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-blue-500 md:rounded-[20px]'></div>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-blue-950 md:rounded-[20px]'></div>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-cyan-950 md:rounded-[20px]'></div>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-emerald-900 md:rounded-[20px]'></div>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-green-950 md:rounded-[20px]'></div>
            <div className='w-[50px] h-[50px] rounded-[10px] md:w-[90px] md:h-[90px] bg-gray-900 md:rounded-[20px]'></div>
            </div>

        </div>





        <div className='bg-blue-700 self-center-safe justify-self-center h-[30vh] w-[50vh] row-start-15 row-end-20 md:row-span-3 md:col-span-3 md:row-start-8 md:row-end-full md:col-start-8 md:col-end-full content-center text-center bg-[url(manufact.jpg)] bg-center bg-cover rounded-[30px]
         shadow-[0px_0px_10px_2px_rgba(0,_255,_255,_0.7)]'>
            <h1 className='font-bold text-white  text-[30px]'> Trusted Manufactures</h1>
        </div>


    </div>
  )
}

export default New2