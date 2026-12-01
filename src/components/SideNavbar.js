import React from 'react'
import { FaPlus } from "react-icons/fa";
export default function SideNavbar() {
  return (
    <div className='SideNavbar'>
       <div className='addColorToNote'>
       <div className="add-button" ><FaPlus className='add-icon' /></div>
          <label>
              <input type="radio" name="gender" value="yellow" className='colorButtons'></input>
    
         </label>

          <label>
              <input type="radio" name="gender" value="blue"></input>
    
         </label>

          <label>
              <input type="radio" name="gender" value="red"></input>
    
          </label>

       
        </div>
    </div>
  )
}
