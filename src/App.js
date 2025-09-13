import React,{useState} from "react";
import movieData from "./data/movieData";
import Movies from "./component/Movies";
import MovieDetails from "./component/MovieDetails";

const App =() =>{

    const [selectedMovie,setSelectedMovie ] = useState(null);
    console.log(selectedMovie);


    return (
        <div>
            {/* <h1>Movie Details</h1>

            {movieData.map((movie) => {
               return <h4 onClick={() => setSelectedMovie(movie)}>{movie.title}</h4>
            })} */}
            <Movies updateSelectedMovie={setSelectedMovie}/>
            <MovieDetails selectedMovie={selectedMovie}/>
            
            {/* {
                selectedMovie &&
                 <div>
                <h5>{selectedMovie.title}</h5>
                <p>{selectedMovie.genre}</p>
                <p>{selectedMovie.director}</p>
            </div>
            } */}
           







        </div>
    )
}


export default App;