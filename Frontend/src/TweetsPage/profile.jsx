import React from "react";
import './home.css'
import './Template.css'
import { TbCircleLetterC } from "react-icons/tb";

export default function Home() {

    return(
        <>
         <div className="Home-Main">
          <div className="Home-Main-left">
            <h1>
            <span className="word"> <TbCircleLetterC className='k1' /></span>
            <span className="word" style={{color:'black', fontSize:'10vw'}}>Collegium</span>
            </h1>
          </div>
         
         </div>
        </>
    )
    
}