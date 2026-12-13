
import AddCard from './AddCard.js'
import Notecard from './Notecard.js'

import { FaSearch } from "react-icons/fa";
import { useState } from 'react';




function Card ({currentNotes,setCurrentNotes}){
const [searchiterm, setSearchediterm] = useState('');
   const [selectedColor, setSelectedColor] = useState('');
   

return(
       <>
           <div className="outer-container">
         
                      
                       <div className="search-container">
                              <FaSearch className="search-icon" />
                               <textarea className='search-area' placeholder="Search" value={searchiterm} onChange={(e)=>{setSearchediterm(e.target.value)}} ></textarea>
                           </div>


                          <div className="header">
                           <h1 className='notes-title'>Notes</h1>
                           <div className="sub-header">
                               
          
                           </div>
                           </div>
                           
                      <div className="cardsContainer">
                         <AddCard setcurrentnotes={setCurrentNotes} currentNotes={currentNotes} selectedColor={selectedColor} setSelectedColor={setSelectedColor}/>
           
                        <Notecard currentNotes={currentNotes} setCurrentNotes={setCurrentNotes} searched_item={searchiterm} />
                        
                     </div>
              </div>
            
       </>
       
)

}
export default Card