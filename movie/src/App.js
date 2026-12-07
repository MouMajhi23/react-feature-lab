import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Box from "./components/Box/Box";
import WatchSummary from "./components/WatchSummary/WatchSummary"
import Search from "./components/Navbar/NavbarComponents/Search";
import Result from "./components/Navbar/NavbarComponents/Result";
import MovieList from "./components/MovieList/MovieList";
import WatchList from "./components/WatchList/WatchList";
import Loader from "./components/Loader/Loader";
import ErrorMsg from "./components/Error/Error";
import SelectedMovie from "./components/SelectedMovie/SelectedMovie";

function Main({ children }) {

  return (
    <main className="main">
      {children}
    </main>
  )
}


const KEY = "Add your key here";
export default function App() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
   
    
  
  function handleSelectId(id){
    setSelectedId((selectedId) => selectedId === id ? null : id);
  }

  function handleCloseMovieDetails(){
     setSelectedId(null)
  }

  function handleAddMovieToWatch(movie){
    setWatched((watched) => [...watched, movie]);
  }

  function handleDeleteMovie(id){
    setWatched((prev) => prev.filter((movie) => movie.imdbID !== id ) )
  }



  useEffect(() => {
    //this is a browser api - nothing to do with react
    const controller = new AbortController()
    async function fetchResult() {
      try {
        setLoading(true);
        setError('');
        const result = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,{signal : controller.signal});

        if (!result.ok) {
          throw new Error("Something went wrong!")
        }

        const data = await result.json();

        if (data.Response === "False") throw new Error("Movie not found!!")
        setMovies(data.Search);
        setError("");

      } catch (err) {
        
        if(err.name !== "AbortError")
        {
          console.log(err.message)
           setError(err.message)
        }
       
      } finally {
        setLoading(false);

      }

    }
    if (query.length < 3) {
      setMovies([]);
      setError('');
      return;
    }
    handleCloseMovieDetails();
    fetchResult();

    return function(){
      controller.abort();
    }

  }, [query])



  return (
    <>
      <Navbar>
        <Search query={query} setQuery={setQuery} />
        <Result movies={movies} />
      </Navbar>
      <Main>
        <Box>
          {loading && <Loader />}
          {!loading && !error && <MovieList movies={movies} handleSelectId={handleSelectId}/>}
          {error && <ErrorMsg message={error} />}

        </Box>

        <Box>
          {selectedId ?
            <SelectedMovie watched={watched} selectedId={selectedId} handleCloseMovieDetails={handleCloseMovieDetails} handleAddMovieToWatch={handleAddMovieToWatch}/>
            :
            <>
              <WatchSummary watched={watched} />
              <WatchList watched={watched} handleDeleteMovie={handleDeleteMovie} />
            </>
          }
        </Box>
        {/* if you want to use element instead of childern - this is how it would be  */}
        {/* <Box element={<MovieList movies={movies}/>}/> */}
      </Main>
    </>
  );
}

// what needs to be implemented : if selectedMovie is in the WatchList already then don't show the 
// rating option / add to watch list option ; becuase by this you will be adding the movie repetatively
// in the watchList
