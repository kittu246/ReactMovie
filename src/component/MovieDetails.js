import React from "react";

const MovieDetails = ({selectedMovie})=>{
    return (
        <div>
            
            {
                selectedMovie &&
                 <div>
                <h5>{selectedMovie.title}</h5>
                <p>{selectedMovie.genre}</p>
                <p>{selectedMovie.director}</p>
            </div>
            }
           
        </div>
    )

}

export default MovieDetails;