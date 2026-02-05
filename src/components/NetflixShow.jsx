import React from 'react'
import { Link } from 'react-router-dom'
export const NetflixShow = () => {

var movies =[
  { movieid:1,moviename:"ram"},
  { movieid:2,moviename:"shyam"},
  { movieid:3,moviename:"kevin"},
];



  return (
    <div>
    <h1>netflixmovies</h1>
    {
        movies.map((movie)=>{

          return<li>
            <Link to={`/watch/${movie.moviename}`}>{movie.moviename}</Link>
          </li>
        }
        
        
        
        )


       

    }




    </div>
  )
}
