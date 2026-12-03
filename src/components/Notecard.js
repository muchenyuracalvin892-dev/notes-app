
import './style.css';
import { FiTrash2 } from "react-icons/fi";
import { useState } from 'react';
 function Notecard({ currentNotes, setCurrentNotes, searched_item }) {
  const [text,settext]=useState(currentNotes);
    const deleteNote = (id) => {
        // Remove the note with the matching ID
        const updatedNotes = currentNotes.filter(
            (note) => note.id !== id
        );

        // Update the notes displayed on the screen
        setCurrentNotes(updatedNotes);
    };

             const filteredNotes = currentNotes.filter((note) =>
        note.title.toLowerCase().includes(searched_item.toLowerCase())
    );

     const handlechange = (e)=>{
         const newContent = e.target.value;
      
           
       }  
    return (
        <>
            
               {filteredNotes.map((note) => (
                <div className="cardContainer" key={note.id} style={{ backgroundColor: note.color || 'white' }}>
                    <div className='card-top-inner-container'>
                        <div className='title_container'>
                             <textarea  style={{marginLeft:25 ,fontWeight:800}} value={note.title}  className='title' placeholder="Untitled"/>
                        </div>
                        
                          <button className="deleteCard" onClick={() => deleteNote(note.id)}> <FiTrash2 /> </button>
                    </div>
                    <textarea type="text" className="text" value={note.text} placeholder='Untitled' onChange={handlechange}/>

                    <div className="cardFooter">
                        <small className="date">{note.date}</small>
                    </div>

                </div>
            ))}
           
            
        </>
    );
}
export default Notecard;