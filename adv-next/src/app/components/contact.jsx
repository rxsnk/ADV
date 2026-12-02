import React from "react";
import Image from "next/image";

function Contact() {
    return (

        <div className="contacts">

            <p className="text-[50px] text-center mb-10"> Let&apos;s work together</p>
        
        <div className="lex flex-col gap-4 place-items-center">
        
        <div className="name"> 
        <p> Name </p>
        <input
        type="text"
        placeholder="Enter your name"
        className="border border-gray-400 rounded-lg p-3 w-100 mb-5"
        />
        </div>
        

        <div className="email"> 
        <p> Email </p>
         <input
        type="text"
        placeholder="Enter your email"
        className="border border-gray-400 rounded-lg p-3 w-100 mb-5"
        />
        </div>


        <div className="msg"> 
        <p> Message </p>
         <textarea
        type="text"
        placeholder="message"
        className="border border-gray-400 rounded-lg p-3 w-100 h-50 mb-5 text-left resize-none"
        />
        </div>


        </div>


        </div>
    );
}

export default Contact;