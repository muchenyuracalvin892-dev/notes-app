import React from 'react'
import {nanoid} from 'nanoid'
import { useState } from 'react'



export default function AddCard({setcurrentnotes,currentNotes}) {
    // usestate to track the change on user input text area and also update the note text to be appended
    const [text,setText]=useState('');


         const newNote = {
            text:text,
            date: new Date().toISOString().split('T')[0],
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
         console.log(newNotes);


     }
  
       const handlechange = (event)=>{
         setText(event.target.value);
       }  
    

  return (
    < div className="addNote">
      <textarea placeholder="Write your note..." rows="8"
       cols="10" onChange={handlechange} value={text}/>
      <button className="addNoteBtn" onClick={() => handleSaveClick()}>Add</button>
    </div>
  );
}