import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import { Routes , Route } from 'react-router-dom';
import Home from './components/Home';
import Products from './components/Products';
import Footer from './components/Footer';
import Details from './components/Details';
function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/products/:id' element={<Details/>}/>
    </Routes>
    <Footer/>
    </>
    
)}

export default App;
