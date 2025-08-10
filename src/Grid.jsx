import React from 'react'

const Grid = () => {
  return (
    <div className='h-screen bg-red-300 grid grid-rows-10 grid-cols-10 gap-2 **:rounded-2xl'>
        <div className=" bg-white border row-span-2 col-span-5 content-center place-items-center grid grid-rows-1 grid-cols-3">
            <span>1</span>
            <span>2</span>
            <span>3</span>
        </div>
        <div className=' bg-red-500 row-span-4 col-span-5'></div>
        <div className='bg-green-300 row-span-5 col-span-2'></div>

        <div className='bg-green-500 row-span-5 col-start-4 col-end-6'></div>

        <div className='bg-yellow-300 row-start-8 row-end-11 col-span-5'></div>

        <div className='grid grid-rows-1 grid-cols-3 row-start-5 row-span-3 col-span-full col-start-6 gap-3 '>
            <div className='bg-purple-500'>
                
            </div>

            <div className="bg-blue-900"></div>
            <div className="bg-gray-300"></div>
        </div>

        <div className='row-start-8 row-span-full col-span-3 bg-amber-600'></div>
        <div className='row-span-full row-start-8 col-span-2 bg-black'></div>
        <div className='row-span-full row-start-8 col-span-2 bg-black'></div>
    </div>
  )
}

export default Grid