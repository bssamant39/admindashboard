import logo from './logo.svg';
import './App.css';
import Dashboard from './Pages/Dashboard';
import Users from './Pages/Users';
import { Route, Routes } from 'react-router-dom';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
      


      
      </Routes>
    </>
  );
}

export default App;
