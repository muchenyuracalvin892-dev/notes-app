import React from 'react'
import { FaPlus } from "react-icons/fa";
import { nanoid } from 'nanoid';

export default function SideNavbar({ selectedColor, setSelectedColor }) {

function Action(e, color) {
  e.preventDefault();
         setTimeout(() => {
    console.log("Selected Color:", color);
  setSelectedColor(color);
  console.log("Selected Color from SideNavbar:", selectedColor);
},10)
}
   const color_buttons=[
  { name: "red", value: "red" , id: nanoid() },
  { name: "blue", value: "blue", id: nanoid() },
  { name: "green", value: "green", id: nanoid() }
]

  return (
    <div className='SideNavbar'>
       <div className='addColorToNote'>
       <div className="add-button" onClick={Action} ><FaPlus className='add-icon' /></div>
         {
          color_buttons.map((button) => (
            <button key={button.id} className="color-button" onClick={(e) => Action(e, button.value)} 
            style={{ backgroundColor: button.value ,width: '30px', height: '30px'}}></button>
          ))
         }
        </div>
    </div>
  )
}
