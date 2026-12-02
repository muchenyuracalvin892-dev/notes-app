  import {nanoid} from 'nanoid'
  



  const date = new Date();

const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
});


  const  Data =[
    {
        title: "to list",
        text: "This is a sample note.",
        date: formattedDate,
        color: "red",
        id: nanoid()
    },
    {
        title: "grocery list",
        text: "This is a sample note.",
        color: "blue",
        date: formattedDate,
        id: nanoid()
    },
    {
        title: "woks",
        text: "This is a sample note.",
        color: "green",
        date: formattedDate,
        id: nanoid()
    }


]



export default Data;