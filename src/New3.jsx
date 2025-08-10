import React from 'react'
import { MdHealthAndSafety } from "react-icons/md";
import { SiTrustpilot } from "react-icons/si";
import { FaHandsHelping } from "react-icons/fa";
import { GrLicense } from "react-icons/gr";

import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa"

const New3 = () => {
  return (
    <div className='h-auto w-screen md:lg:grid  md:lg:grid-cols-11 md:lg:grid-rows-10 gap-4 *:rounded-[1px]'>

        <div className="row-start-3 row-end-9 col-start-2 col-end-5 grid grid-cols-1 grid-rows-4">

            <div className='row-span-3 col-span-1  flex flex-col justify-center gap-5 text-cyan-900 '>
            <h1 className='font-bold text-[35px] text-center'>SAFETY AND COMFORTS</h1>
            <p className='text-[17px] text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem optio blanditiis animi saepe odio exercitationem provident ex, maiores architecto quos consequuntur fugiat laboriosam unde, aut a minus reprehenderit sit eaque.</p>
            </div>
            <div className='flex justify-center items-center gap-10 text-cyan-900'>
                <p className='hover:text-black cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><MdHealthAndSafety size={60}/></p>
                <p className='hover:text-black cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><SiTrustpilot size={60} /></p>
               <p className='hover:text-black cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'> <FaHandsHelping size={60}/></p>
            </div>

        </div>



        <div className="row-start-3 row-end-9 col-start-5 col-end-8  bg-[url(bag3.jpg)] bg-center bg-cover rounded-[10px]"></div>




        <div className="row-start-3 row-end-9 col-start-8 col-end-11 grid grid-cols-1 grid-rows-2 gap-2">
            <div className='row-span-1 col-span-1 bg-white content-center justify-items-center'>
                <h1 className='text-[55px] font-bold text-cyan-900'>ABOUT US</h1>
                <p className='text-[19px] text-cyan-900 font-semibold text-center'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione recusandae voluptatum non.</p>
                <p className='justify-items-center-safe text-cyan-900 hover:text-black cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><GrLicense size={30}/></p>
            </div>


            <div className='row-span-2 col-span-1 flex flex-col gap-2.5 justify-center items-center'>
                <h1 className='text-[35px] font-bold text-cyan-900'>Customers Details</h1>
                <p className='text-[17px] font-bold text-cyan-900 text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id, nisi.</p>
                <p className='text-white text-[20px] font-bold text-center bg-green-700 p-4 rounded-2xl hover:bg-cyan-900 cursor-pointer
                hover:transition duration-300 ease-in-out hover:scale-110'>Contact</p>
            </div>

        </div>




        <div id='footer' className='row-start-9 row-end-15 col-start-1 col-end-12 p-9 bg-cyan-900 flex items-center justify-center gap-11'>
            <div className='hover:text-white cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><FaFacebook size={40}/></div>
            <div className='hover:text-white cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><FaTwitter size={40}/></div>
            <div className='hover:text-white cursor-pointer hover:transition duration-300 ease-in-out hover:scale-110'><FaYoutube size={40}/></div>
        </div>
         
    </div>
  )
}

export default New3