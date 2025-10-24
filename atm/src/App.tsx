import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import LogIn from './components/pages/LogIn/LogIn'
import Home from './components/pages/Home/Home'
import Deposit from './components/pages/Deposit/Deposit'
import Withdrawal from './components/pages/Withdrawal/Withdrawal'
import History from './components/pages/History/History'

function App() {

  return (
        <>
        <BrowserRouter>
          <Routes>
        <Route path='/login' element = {<LogIn/>}></Route>
        <Route path='/home' element = {<Home/>}></Route>
        <Route path='/deposit' element = {<Deposit/>}></Route>
        <Route path='/withdrawal' element = {<Withdrawal/>}></Route>
        <Route path='/history' element = {<History />}></Route>


          </Routes>
        </BrowserRouter>
        </>
   
    
  )
}

export default App
