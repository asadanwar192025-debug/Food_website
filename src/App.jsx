import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Services from './components/Services/Services'
import Banner from './components/Banner/Banner'
import Available from './components/Available/Available'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import Footer from  './components/Footer/Footer.jsx'
 import AOS from "aos";
import "aos/dist/aos.css";
import Hero from './components/Hero/Hero.jsx'



const App = () => {
 

React.useEffect(() => {
  AOS.init({
    offset: 100,
    duration: 800,
    easing: "ease-in-sine",
    delay: 100,
  });
}, []);
  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar/>
      <Hero/>
      <Services/>
      <Banner/>
      <Available/>
      <Testimonials/>
      <Footer/>
      
    </div>
  )
}

export default App
