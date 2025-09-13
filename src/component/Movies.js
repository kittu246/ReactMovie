import React,{useState} from "react";
import movieData from "../data/movieData";
import MovieDetails from "./MovieDetails";


const Movies =({updateSelectedMovie}) =>{

    //  const [selectedMovie,setSelectedMovie ] = useState(null);
    return (
        <div>
           <h1>Movie Details</h1>

            {movieData.map((movie) => {
               return <h4 onClick={() => updateSelectedMovie(movie)}>{movie.title}</h4>
            })} 
            {/* <MovieDetails selectedMovie={selectedMovie} /> */}

        </div>
    )

}

export default Movies;