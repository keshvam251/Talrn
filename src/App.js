
import { createBrowserRouter } from 'react-router-dom';
import './App.css';
import ClientShowcase from './components/ClientShowcase';
import Experince from './components/Experience';
import Footer from './components/footer/Footer';

import Navbar from './components/Header/page';
import HeroSection from './components/Home/Herosection';
import Home from './components/Home/page';
import News from './components/News';
import OutSoucring from './components/OutSoucring';


function App() {
   
  return (
   



    <div className='text-center justify-center'>
      <Navbar/>
      <Home/>
      <div className='overflow-hidden'>
      <HeroSection/>

      </div>
      <ClientShowcase/> 
      <div className='overflow-hidden'>

      <Experince/>
      <News/>
      <OutSoucring/>
      <Footer/>
      
      </div>
    </div>
  );
}

export default App;
