
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import { Home } from './components/Home'
import { Card } from './components/Card'
import { useState , createContext} from 'react'

export const appContext = createContext();

function App() {
  
  const [cart,setCart]=useState([]);

  return (
    <>
    <appContext.Provider value={{cart,setCart}}>
     <BrowserRouter>
     <Header cart={cart}/>
     <div className="container">
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/card' element={<Card />}/>

      </Routes>
    </div>
    </BrowserRouter>
    </appContext.Provider>
    </>
  )
}

export default App
