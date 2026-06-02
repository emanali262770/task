import React from 'react'

const CarousalBanner = () => {
  return (
    <div>
        <main className=" w-full  flex items-center justify-center gap-10 py-10 ">
            <img src="/car1.png" alt="" />
            <img src="/car2.png" alt="" className=" hover:scale-105 duration-300 " />
            <img src="/car3.png" alt="" />
          
        </main>
    </div>
  )
}

export default CarousalBanner