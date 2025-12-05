import './App.css'
import {Routes,Route} from 'react-router-dom'
import Navbar from './component/pages/Navbar'
import Login from './component/pages/Login'
import Register from './component/pages/Register'
import Dashboard from './component/pages/Dashboard'
import 'bootstrap/dist/css/bootstrap.min.css';
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {

  return (
    <>
    <ToastContainer/>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='register' element={<Register/>}/>
    </Routes>

          </>
  )
}

export default App
