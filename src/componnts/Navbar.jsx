import React from 'react'

const Navbar = () => {
  return (
    <div>
        <div className="Main w-full bg-[#010002] h-[52px] flex items-center justify-between pl-[40px] ">
            <div className="left-side h-full flex items-center gap-[40px] ">
                <img src="/logo.png" alt="" className="w-[214px] h-[33px]  " />
                <div className="nav-Links flex items-center gap-[40px] ">
                    <a href="" className="text-[12px] text-[#FFFFFF] font-medium leading-[17px] tracking-[0.02em]">Home</a>
                    <a href="" className="text-[12px] text-[#FFFFFF] font-medium leading-[17px] tracking-[0.02em]">Games</a>
                    <a href="" className="text-[12px] text-[#FFFFFF] font-medium leading-[17px] tracking-[0.02em]">Help</a>
                    
                </div>
            </div>

            <div className="right-side h-full flex items-center gap-[30px] ">
                <img src="/globe.png" alt="" className="w-[24px] h-[24px] " />
                <img src="/user.png" alt="" className="w-[24px] h-[24px] " />
                <button className="border-[1px] border-[#FFFFFF33] text-[14px] rounded-3xl w-[103px] h-[37px] text-[#FFFFFF] ">Login</button>
                <button className="bg-[#E92023] text-[14px]  w-[128px] h-[52px] text-[#FFFFFF] ">Register</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar