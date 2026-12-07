import WatchMovie from "../WatchMovie/WatchMovie";
const WatchList = ({ watched, handleDeleteMovie }) => {
    return (
        <ul className="list"  >
            {watched.map((movie) => (
                <>
                <WatchMovie movie={movie} key={movie.imdbID} handleDeleteMovie={handleDeleteMovie} />
                {
                    console.log("movie id : ", movie.imdbID)
                }
                </>
                
            ))}
        </ul>
    )
}
export default WatchList;