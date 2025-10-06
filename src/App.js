// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/page";
import Home from "./components/Home/page";
import Why from "./components/Why";
import ClientShowcase from "./components/ClientShowcase";
import Experience from "./components/Experience";
import News from "./components/News";

import RotatingCardCarousel from "./components/RotatingCardCarousel";
import Footer from "./components/footer/Footer";
import "./App.css";
import HeroSection from "./components/Home/Herosection";
import OutSourcing from "./components/OutSoucring";

function App() {
  return (
    <Router>
      <div className="App bg-gray-100 min-h-screen">
        <Header />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <div className="space-y-8">
                  <Home />

                 

                 <HeroSection/>
                 
                  <ClientShowcase />
                
                  <Experience />


                  <News />


                  <div className="mx-5 py-5">
                  <OutSourcing/>

                  </div>
                </div>
              }
            />

            <Route path="/why" element={<Why />} />
            <Route path="/developers" element={<RotatingCardCarousel />} />
            <Route path="/clients" element={<ClientShowcase />} />
            <Route path="/pricing" element={<Experience />} />
            <Route path="/news" element={<News />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
