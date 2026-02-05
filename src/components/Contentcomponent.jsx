import React from 'react'
import einstine from '../assets/einstine.jpg'

export default function Contentcomponent() {
     var student= {
     Name:"devdip",
     Age:"22",
     city:"rajkot",
     pincode:"360410"
     };
  return (
    <div style={{border:"1px solid blue",display:'flex' }}>
       
    <p> <span style={{display:'block'}}>this is the greatest scientist albert einstine.</span>
     <span style={{display:'block'}}> he born in germany. </span>
      <span style={{display:'block'}}> he get noble prize in 1915 in science.</span>
    </p>
    <img src={einstine} /> 
 
    </div>
  )
}
