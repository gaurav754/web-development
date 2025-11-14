import Header, {SubHeader} from './components/Header'
import Footer from './components/Footer'
import Name from './components/Name'
import Body from './components/body'
import Food from './components/Food'
import './App.css'

const App = () => {
  return (
    <div>
        <Header/>
        <SubHeader/>
        <Body/>
        <h1>App</h1>
        <Footer/>
        <Body info = " "/>
        <Name myname = "Gaurav"/>
        <Food foodname = "Pizza"/>
    </div>
  )
}

export default App