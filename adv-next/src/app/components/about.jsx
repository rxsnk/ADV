import React from "react";
import Image from "next/image";

function About() {
    return (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-5 py-16">

        <div className="flex-1 space-y-10 text-left ml-15">
        <div className="her">
        <p className="text-[80px]"> WHO IS SHE? </p>
        <p className="text-[30px]">An aspiring graphic designer with at least one year experience on the field.</p>
        </div>

        <div className="history">
        <h1 className="text-[55px]"> From Paper to Pixel </h1>
        <p className="text-[30px]"> I started out with working with paper, paint, and ink before bringing my creativity into a digital space. Years of traditional drawing taught me how to see balance, color harmony, and typographic detail long before opening design software.
Today, I apply those fundamentals to graphic design—turning rough sketchbook concepts into clean brand visuals, custom lettering, and cohesive digital layouts.</p>
        </div>
        </div>


        <div className="flex-1 mt-20" >
        <div className="md:ml-120 mb-10">
            <h1 className="text-[35px]"> Experiences</h1>
            <p className="text-[25px]"> ITS Creatives Committee 2025 - Present </p>
            <p className="text-[25px]"> IT Olympiad (infographics) - October 2026</p>
        </div>

        <div className="mb-10 md:ml-40">
            <h1 className="text-[35px]">Software used</h1>
        <div className="oval">
            <p className="text-[25px]"> canva </p>
            <p className="text-[25px]"> blender </p>
        </div>

        </div>

        <div className="mb-10 md:ml-120">
            <h1 className="text-[35px]">Currently exploring </h1>

            <div className="oval">
            <p className="text-[25px]"> blender </p>
            <p className="text-[25px]"> logo animation </p>
            </div>   
        </div>
        </div>
    
        </div>
       
    );
}

export default About;