import React from "react";
import Image from "next/image";


function Home() {
    return (

        <div className="home">
            <><Image
            src="/images/R.png"
            alt="profile"
            width={1600}
            height={600}
            priority>

        </Image>
        
        
        <div className="absolute top-[35%] right-[3%] -translate-y-1/2 z-2 max-w-480px text-white text-left">
                <h1 className="text-[140px] leading-30">GRAPHX <br/> PORTFOLIO</h1>
                <p className="text-[30px] mb-8">I am Rexxa</p>

            <div className="flex justify-center">
            <button className="text-[30px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
                My Design
            </button>

            <button className="text-[30px] bg-violet-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded ml-20">
                About Me
            </button>
            </div>

            </div></>


        

        </div>
       
    );
}

export default Home;