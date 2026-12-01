import { useState } from 'react';
import Card from './components/card-component-render.js'
import './App.css';
import Data from './components/Data.js';


  
function App() {
const [currentNotes, setCurrentNotes] = useState(Data);

  return (
    <>
       <div>
          <Card currentNotes={currentNotes} setCurrentNotes={setCurrentNotes} />
       </div>
    </>
)
}

export default App;
