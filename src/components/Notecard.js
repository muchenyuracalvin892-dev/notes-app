
import './style.css';

function Notecard({ currentNotes, setCurrentNotes }) {

    const deleteNote = (id) => {
        // Remove the note with the matching ID
        const updatedNotes = currentNotes.filter(
            (note) => note.id !== id
        );

        // Update the notes displayed on the screen
        setCurrentNotes(updatedNotes);
    };

    return (
        <>
            

            {currentNotes.map((note) => (
                <div className="innerContainer" key={note.id}>

                    <button className="deleteCard" onClick={() => deleteNote(note.id)}>   X </button>

                    <span className="text">{note.text}</span>

                    <div className="cardFooter">
                        <small className="date">{note.date}</small>
                    </div>

                </div>
            ))}
            
        </>
    );
}

export default Notecard;
