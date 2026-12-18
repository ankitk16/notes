import Note from "./components/Note"
import { useState, useEffect } from 'react'
import axios from 'axios'
import noteService from './services/notes'
import Notification from "./components/notification"
import Footer from "./components/Footer"

const App = () => {
  
  //vars
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [showAll, setShowAll] = useState(true)
  const [errorMessage, setErrorMessage] = useState('some error happened...')

  //use effect
  useEffect(() => {
    console.log('effect')
    noteService
      .getAll()
      .then(intialNotes => {
        setNotes(intialNotes)
      })
  }, [])

  //new notehandler
  const addNote = (event) => {
    event.preventDefault()
    const noteObject = {
      content: newNote,
      important: Math.random() < 0.5,
      
    }

    noteService
      .create(noteObject)
      .then(returnedNote =>{
        setNotes(notes.concat(returnedNote))
        setNewNote('')
      })
  }

  //log
  console.log("App Notes", notes.length)

  //set state of new_note
  const handleNoteChange = (event) =>{
    console.log(event.target.value)
    setNewNote(event.target.value)
  }

  //toggle importance of a note
  const toggleImportanceOf = (id) => {
    const note = notes.find(n => n.id === id)
    const changedNote = {...note, important: !note.important}
    
    noteService
      .update(id, changedNote)
      .then(returnedNote =>
        setNotes(notes.map(note => note.id === id ? returnedNote : note)))
      
        .catch((error) => {
          setErrorMessage(
            `Note ${note.content} was already removed from the server`
          )
          setTimeout(() => {
            setErrorMessage(null), 5000
          })
          setNotes(notes.filter(note=>note.id !==id ))
        })
      }
  

  //important versus all
  const handleShow = () => setShowAll(!showAll)
  const notesToShow = showAll 
                      ? notes
                      : notes.filter(note => note.important === true)

  //log
  console.log("App working till return entry")
  //main html generator
  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />
      <div>
        <button onClick={handleShow}> show {!showAll ? 'all' : 'important'} </button>
      </div>
      <ul>
        {notesToShow.map(note =>
          <Note  key={note.id} note={note}  toggleImportance={()=>toggleImportanceOf(note.id)}/>
        )}
      </ul>
      <form onSubmit={addNote}>
        <input  value={newNote} onChange={handleNoteChange}/>
        <button type="submit"> save </button>
      </form>
      <Footer />
    </div>
  )
}

export default App
