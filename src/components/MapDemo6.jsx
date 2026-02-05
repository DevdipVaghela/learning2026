import React from 'react'

export const MapDemo6 = () => {

  var products =[

    {id:1,name:'trimmer',no:60},
    {id:2,name:'book',no:80}
  ]
  return (
    <div>
      <h1>MapDemo6</h1>
      {
        products.map((product)=>
        {
          return <li>{product.id} - {product.name} - {product.no}</li>
        })
      }


    </div>
  )
}
