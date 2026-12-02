import React from "react";
import Image from "next/image";

function Project() {
    return (

    <div className="Projects">

        <p className="text-[40px] text-center"> Recent Project Designs</p>
        
        <div className="designs">
        <div className="design1">
        <Image
                    src="/images/design1.png"
                    alt="Design1"
                    width={500}
                    height={700}
                    priority>
        
                </Image>
        </div>

        <div className="design2">
        <Image
                    src="/images/Design2.png"
                    alt="design2"
                    width={500}
                    height={700}
                    priority>
        
                </Image>
        </div>

        <div className="design3">
        <Image
                    src="/images/Design3.jpg"
                    alt="design3"
                    width={500}
                    height={700}
                    priority>
        
                </Image>
        </div>

        <div className="design4">
        <Image
                    src="/images/Design4.png"
                    alt="design4"
                    width={500}
                    height={700}
                    priority>
        
                </Image>
        </div>

        <div className="design5">
        <Image
                    src="/images/Design5.jpg"
                    alt="design5"
                    width={500}
                    height={700}
                    priority>
        
                </Image>
        </div>


        </div>
       </div>
    );
}

export default Project;