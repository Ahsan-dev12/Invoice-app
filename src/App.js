import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Login from './components/login/Login';
import Register from './components/register/Register';

function App() {
  return (
    <>
     <Routes>
       <Route path='/login' element={<Login />}/>
       <Route path='/register' element={<Register />}/>
     </Routes>
    </>
  );
}

export default App;
