import React from "react";

const Hero = () => {
  return (
    <main
      className="w-full h-[677px] bg-[url('/hero.png')] bg-cover bg-center relative"
    >
      
      <div className="absolute inset-0 bg-black/60">
        <div className="h-full flex flex-col items-center justify-center text-center px-4">

         
          <div className="bg-[#5B2D65] text-white px-8 py-3 rounded-full text-lg font-medium mb-6">
            Where play to earn meets gamtification
          </div>

          
          <h1 className="text-white heading font-extrabold leading-none max-w-[900px] text-6xl md:text-7xl lg:text-8xl">
            Enjoy Ultimate Gaming
            <br />
            Experience
          </h1>

        
          <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition">
            GET STARTED
            <p className="text-[18px]">→</p>
          </button>

        </div>

        <div className="images flex items-center justify-center gap-10 absolute bottom-10 left-1/2 transform -translate-x-1/2">
            <img src="/img1.png" alt="" className=" w-[149px] h-[34px] object-contain " />
            <img src="/img2.png" alt="" className=" w-[149px] h-[34px] object-contain" />
            <img src="/img3.png" alt="" className=" w-[149px] h-[34px] object-contain" />
            <img src="/img4.png" alt="" className=" w-[149px] h-[34px] object-contain" />
        </div>
      </div>
    </main>
  );
};

export default Hero;