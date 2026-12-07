import { useEffect, useState } from "react";
import Review from "../Review/Review";
import Loader from "../Loader/Loader";
const KEY = "78d07906";
const SelectedMovie = ({ selectedId, handleCloseMovieDetails, handleAddMovieToWatch, watched }) => {
    const [seletedMovieDetail, setSelectedMovieDetail] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [userRating, setUserRating] = useState('');
    const isWacthced = watched.map((movie) => movie.imdbID).includes(selectedId)

    const {
        Title: title,
        Genre: genre,
        imdbRating: imdbrating,
        Actors: actors,
        Year: year,
        Poster: poster,
        Runtime: runtime,
        Plot: plot,
        Released: released,
        Director: director
    } = seletedMovieDetail;

    function handleAdd() {
        const newWatchedMovie = {
            imdbID: selectedId,
            title,
            year,
            poster,
            imdbrating: Number(imdbrating),
            runtime: Number(runtime.split(" ").at(0)),
            userRating
        }
        handleAddMovieToWatch(newWatchedMovie);
        handleCloseMovieDetails();
    }


    useEffect(function () {
        async function fetchMovieDetails() {
            setIsLoading(true)
            const result = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`);
            const data = await result.json();
            setSelectedMovieDetail(data);
            setIsLoading(false);
        }
        fetchMovieDetails()
    }, [selectedId])

    useEffect(function () {
        if (!title) return
        document.title = `Movie | ${title}`;
        return () => document.title = "MovieMania";
    }, [title])

    useEffect(function () {
        function callback(e) {
            if (e.code === "Escape") {
                handleCloseMovieDetails();
                console.log("Movie is closed with key press!")
            }
        }
        document.addEventListener("keydown", callback)
        return () => {
            document.removeEventListener("keydown",callback)
        }
    }, [handleCloseMovieDetails])

    return (
        <div className="details">
            {isLoading ? <Loader /> :
                <>
                    <header>
                        <button className="btn-back" onClick={handleCloseMovieDetails}>
                            &larr;
                        </button>
                        <img src={poster} alt={`poster of the movie ${title}`} />
                        <div className="details-overview">
                            <h2>{title}</h2>
                            <p>{released} &bull; {runtime} </p>
                            <p>{genre}</p>
                            <p>⭐️ <span>{imdbrating}</span> IMDb Rating</p>
                        </div>
                    </header>
                    <section>
                        {!isWacthced ?
                            <div className="rating">
                                <Review maxRating={10} onSetRating={setUserRating} />
                                {userRating > 0 && (
                                    <button className="btn-add" onClick={handleAdd}>+ add to watchlist</button>
                                )}
                            </div> :
                            <p>This Movie is already present in your watchlist!</p>
                        }
                        <p><em>{plot}</em></p>
                        <p>Starring {actors}</p>
                        <p>Directed by : {director}</p>
                    </section>
                </>}


        </div>
    )
}
export default SelectedMovie;