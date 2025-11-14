import React from 'react'
import Nav1 from './components/Nav1'
import Choice from './components/Choice'
import { Route,Routes } from 'react-router-dom'
import Playing from './components/Playing'
import Singing from './components/Singing'
import Watching from './components/Watching'

const App = () => {
  return (
    <div>
        <Nav1/>
        <Routes>
            <Route path='/choice' element={<Choice/>}>
              <Route path='playing' element={<Playing/>}/>
              <Route path='singing' element={<Singing/>}/>
              <Route path='watching' element={<Watching/>}/>
            </Route>
        </Routes>
    </div>
  )
}

export default App