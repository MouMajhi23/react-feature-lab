const WatchMovie = ({movie, handleDeleteMovie}) =>{
    
    return(
        <li>
                    <img src={movie.poster} alt={`${movie.title} poster`} />
                    <h3>{movie.title}</h3>
                    <div>
                        <p>
                            <span>⭐️</span>
                            <span>{movie.imdbrating.toFixed(2)}</span>
                        </p>
                        <p>
                            <span>🌟</span>
                            <span>{movie.userRating.toFixed(2)}</span>
                        </p>
                        <p>
                            <span>⏳</span>
                            <span>{movie.runtime.toFixed(2)} min</span>
                        </p>
                        <button className="btn-delete" onClick={() => handleDeleteMovie(movie.imdbID)}>X</button>
                    </div>
                </li>
    )   
}
export default WatchMovie;