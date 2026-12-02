
import AddCard from './AddCard.js'
import Notecard from './Notecard.js'
import SideNavbar from './SideNavbar.js'
import { FaSearch } from "react-icons/fa";
import { useState } from 'react';

function Card ({currentNotes,setCurrentNotes}){
const [searchiterm, setSearchediterm] = useState('');
   const [selectedColor, setSelectedColor] = useState('');
       
return(
       <>
           <div className="outer-container">
          <SideNavbar selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
          <div className='Section1'>
                      
                       <div className="search-container">
                          <textarea className='search-area' placeholder="Search" value={searchiterm} onChange={(e)=>{setSearchediterm(e.target.value)}} ></textarea>
                          <FaSearch className="search-icon" />
                          </div>
                           <h1 className='notes-title'>Notes</h1>
                      <div className="cardsContainer">
                         <AddCard setcurrentnotes={setCurrentNotes} currentNotes={currentNotes} selectedColor={selectedColor} />
           
                        <Notecard currentNotes={currentNotes} setCurrentNotes={setCurrentNotes} searched_item={searchiterm} />
                        
                     </div>
              </div>
              </div>
       </>
       
)

}
export default Card