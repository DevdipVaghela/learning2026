import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

//import './App.css'
import { Headercomponent } from './components/Headercomponent'
import  Contentcomponent  from './components/Contentcomponent'
import Footercomponent from './components/Footercomponent'
//import { MapDemo1 } from './components/MapDemo1'
import { MapDemo5 } from './components/MapDemo5'
import { MapDemo1 } from './components/MapDemo1'
import { MapDemo2 } from './components/MapDemo2'
import { MapDemo6 } from './components/MapDemo6'
import { Route, Routes } from 'react-router-dom'
import { NetflixHome } from './components/NetflixHome'

import {Home} from './components/Home'
import { Navbar } from './components/Navbar'
import { NetflixShow } from './components/NetflixShow'

import { Errormessage } from './components/Errormessage'
import { Watch } from './components/Watch'
function App() {
        
 
//rafc
//rfc 

//dom and bom parent 
  return (
    <div>
   <Navbar></Navbar>
    
    <Routes>

    <Route path="/netflixhome"  element={<NetflixHome/>}></Route>
    <Route path="/netflixshow"  element={<NetflixShow/>}></Route>
    <Route path="/"  element={<Home/>}></Route>
     <Route path="/watch/:name" element={<Watch/>}></Route>
    <Route path="/*" element= {<Errormessage/>}></Route>
    </Routes>
    
     
    

       
    </div>
  )
}

export default App
