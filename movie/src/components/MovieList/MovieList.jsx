import Movie from "../Movie/Movie";

const MovieList = ({movies, handleSelectId}) => {
    return (
        <ul className="list list-movies">
            {movies?.map((movie) => (
                <Movie movie={movie} key={movie.imdbID} handleSelectId={handleSelectId}/>
            ))}
        </ul>
    )
}
export default MovieList;