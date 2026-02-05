import React from 'react'

export const MapDemo5 = () => {

    let countrys =['india','russia','china','america']
  return (
    <div>
        <h1>MapDemo5</h1>
    {
        countrys.map((cn)=>{
                   return <h1>{cn}</h1>
        })

    }
       
    </div>
  )
}
