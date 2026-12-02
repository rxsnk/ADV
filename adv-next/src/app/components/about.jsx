import React from "react";
import Image from "next/image";

function About() {
    return (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-5 py-16">

        <div className="flex-1 space-y-10 text-left ml-15">
        <div className="her">
        <p className="text-[90px]"> WHO IS SHE? </p>
        <p className="text-[45px]">An aspiring graphic designer with at least one year experience on the field.</p>
        </div>

        <div className="history">
        <h1 className="text-[65px]"> From Paper to Pixel </h1>
        <p className="text-[40px]"> I started out with working with paper, paint, and ink before bringing my creativity into a digital space. Years of traditional drawing taught me how to see balance, color harmony, and typographic detail long before opening design software.
Today, I apply those fundamentals to graphic design—turning rough sketchbook concepts into clean brand visuals, custom lettering, and cohesive digital layouts.</p>
        </div>
        </div>


        <div className="flex-1 mt-20" >
        <div className="md:ml-105 mb-15">
            <h1 className="text-[50px]"> Experiences</h1>
            <p className="text-[30px]"> ITS Creatives Committee 2025 - Present </p>
            <p className="text-[30px]"> IT Olympiad (infographics) - October 2026</p>
        </div>

        <div className="mb-15 md:ml-18">
            <h1 className="text-[50px]">Software used</h1>
        <div className="flex gap-10">
            <p className="text-[30px]"> canva </p>
            <p className="text-[30px]"> blender </p>
        </div>

        </div>

        <div className="mb-15 md:ml-105">
            <h1 className="text-[50px]">Currently exploring </h1>

            <div className="flex gap-10">
            <p className="text-[30px]"> blender </p>
            <p className="text-[30px]"> logo animation </p>
            </div>   
        </div>
        </div>
    
        </div>
       
    );
}

export default About;