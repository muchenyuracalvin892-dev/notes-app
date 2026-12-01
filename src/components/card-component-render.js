
import AddCard from './AddCard.js'
import Notecard from './Notecard.js'
import Navbar from './Navbar.js'
import SideNavbar from './SideNavbar.js'

function Card ({currentNotes,setCurrentNotes}){
return(
       <>
          
         <SideNavbar/>
          <div className='Section1'>
                      <Navbar/>
                           <h1 className='notes-title'>Notes</h1>
                      <div className="cardsContainer">
                        
                        <Notecard currentNotes={currentNotes} setCurrentNotes={setCurrentNotes}  />
                         <AddCard setcurrentnotes={setCurrentNotes} currentNotes={currentNotes} />
           
                     </div>
              </div>
       </>
       
)

}
export default Card