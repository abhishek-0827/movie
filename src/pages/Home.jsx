import MovieCard from "../components/MovieCard"
import '../css/Home.css';
import { useState } from "react"
export default function Home(){
    console.log("Rendering Home");
    const movies=[
        {id:1,title:"john wick",releasedate:"2020"},
        {id:2,title:"coolie",releasedate:"2025"},
        {id:3,title:"jananayagan",releasedate:"2026"},
        {id:4,title:"jilla",releasedate:"2015"},
    ];
    const [searchquery,setsearchquery] = useState("");
    const handesearch = (e) => {
        e.preventDefault();
        // alert(`You searched for ${searchquery}`)
    };
    return (
        <div className="home">
            <form className="search-form" onSubmit={handesearch}>
                <input type="text" 
                placeholder="search for movies" 
                className="search-input"
                    value={searchquery}
                    onChange={(e) => setsearchquery(e.target.value)}>
                </input>
                <button className="search-btn">SEARCH</button>
            </form>

            <h1>Movie List</h1>
            <div className="movie-grid">
               {movies.map((movie) => movie.title.toLowerCase().startsWith(searchquery) && (<MovieCard movie={movie} key={movie.id}/>))}
            </div>
        </div>
    )
}