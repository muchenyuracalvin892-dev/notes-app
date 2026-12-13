import React from 'react'
import {nanoid} from 'nanoid'
import { useState } from 'react'


export default function AddCard({setcurrentnotes,currentNotes, selectedColor,setSelectedColor}) {
    // usestate to track the change on user input text area and also update the note text to be appended
    const date = new Date();
    const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
});

    const [text,setText]=useState('');
     const [title,setTitle]=useState('');
           const currentcolor = selectedColor;
         const newNote = {
            text:text,
            title:title,
            date: formattedDate,
            color: currentcolor,
            id: nanoid()
        
        }
        //newNotes has an update notes icluding the 
       


        //handleSaveClick  function adds notes  when clicked
const handleSaveClick=()=>{
         const newNotes = [...currentNotes, newNote];
        // newly updated notes array with the new note added
          // setUpdatedNotes(newNotes);
         setcurrentnotes(newNotes);
          setText('');
         console.log(selectedColor+" color selected");
          console.log(selectedColor+" current color selected");
        


     }
  
       const handlechange = (event)=>{
         setText(event.target.value);

       }  
     const handlechangetitle = (event)=>{
         setTitle(event.target.value);
       } 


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
         { name: "green", value: "green", id: nanoid() },
         { name: "white", value: "white", id: nanoid() }
       ]
       

  return (
    < div className="addNote">
      <textarea placeholder="Write your note..." className='card-title' onChange={handlechangetitle} value={title}/>
      <textarea placeholder="Write your note..." rows="8"
       cols="10" className='addnote-textarea' onChange={handlechange} value={text} style={{background:selectedColor}}/>
       <div className="addnotefooter">
         {
          color_buttons.map((button) => (
            <button key={button.id} className="color-button" onClick={(e) => Action(e, button.value)} 
            style={{ backgroundColor: button.value ,width: '20px', height: '20px'}}></button>
          ))
         }
          <button className="addNoteBtn" onClick={() => handleSaveClick()}>Add</button>
       </div>
     
    </div>
  );
}