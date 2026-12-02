import React from "react";
import Image from "next/image";


function Home() {
    return (

            <><Image
            src="/images/R.png"
            alt="profile"
            width={1300}
            height={500}
            priority>

        </Image>
        
        
        <div className="absolute top-1/2 right-[8%] -translate-y-1/2 z-2 max-w-480px text-white text-left">
                <h1 className="text-[140px] leading-30">GRAPHX <br/> PORTFOLIO</h1>
                <p>I am Rexxa</p>
            </div></>

       
    );
}

export default Home;