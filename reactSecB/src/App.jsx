import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './components/Home'
import Counter3 from './components/Counter3'
import Table from './components/Table'
import Header from './components/Header'
import Footer from './components/Footer'
import Error from './components/Error'
import Lang from './components/Lang'
import Python from './components/Python'
import Java from './components/Java'
import Query from './components/Query'
import UseEffect from './components/UseEffect'
import UsememoInfo from './components/UsememoInfo'
import ChangeName from './components/ChangeName'

const App = () => {
  return (
    <>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/counter' element={<Counter3/>}/>
          <Route path='/table' element={<Table/>} />
          <Route path='/lang' element={<Lang/>}>
            <Route path='python' element={<Python/>} />
            <Route path='java' element={<Java/>} />
          </Route>
          <Route path='/query' element={<Query/>} />
          <Route path='/useEffect' element={<UseEffect/>} />
          <Route path='/useMemo' element={<UsememoInfo/>} />
          <Route path='/changeName' element={<ChangeName/>} />
          <Route path='*' element={<Error/>} />
        </Routes>
        <Footer/>
    </>
  )
}

export default App