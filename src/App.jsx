import React from 'react'
import Navbar from './components/Navbar'
import CreateForm from './components/CreateForm'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Read from "./components/Read"
import Update from "./components/Update"
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>

        <Routes>

          <Route 
            path='/'
            element = {<CreateForm/>}
          />
          <Route 
            path='/read' 
            element = {<Read/>}
          />
          <Route
          path='/edit/:id'
          element = {<Update/>}
          />
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App