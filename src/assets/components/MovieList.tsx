import { useState, useEffect } from "react";
import MovieCard from "./MovieCard.tsx"


interface Movie {
    id: string;
    title: string;
    watched: boolean;
}

const initialMovies: Movie[] = [
    { id: "1", title: "Inception", watched: false },
    { id: "2", title: "Interstellar", watched: true },
    { id: "3", title: "Wicked", watched: true },
];

const MovieList = () => {

    const [movies, setMovies] = useState<Movie[]>(() => {
        const saved= localStorage.getItem("movies");
        return saved ? JSON.parse(saved) : initialMovies;
    });

    const [text, setText] = useState("");


    useEffect(() => {
        localStorage.setItem("movies", JSON.stringify(movies));
    }, [movies]);

    useEffect(() => {
        const toWatch = movies.filter(movie => !movie.watched).length;
        document.title = `Να δω: ${toWatch} ταινίες`
    }, [movies]);


    const addMovie = () => {
        if (text.trim() === "") {
            return;
        }
        const newMovie: Movie = {
            id: crypto.randomUUID(),
            title: text.trim(),
            watched: false,
        }
        setMovies(prev => [...prev, newMovie]);
        setText("");
    }

   const deleteMovie = (id: string) => {
        setMovies(prev => prev.filter(movie => movie.id !== id));
   }
   const toggleMovie = (id: string) => {
        setMovies(prev => prev.map(movie =>
        movie.id === id ? { ...movie, watched: !movie.watched} : movie
        ));
   }

    return (
     <>
        <div className="mx-auto mt-8 max-w-md">
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="flex-1 border bg-white px-4 py-2"
                    placeholder="Νέα ταινία"
                />
                <button
                    className="bg-gray-900 px-4 py-2 text-white cursor-pointer"
                    onClick={addMovie}
                >
                    Προσθήκη
                </button>
            </div>
            <ul className="space-y-2">
                {movies.map((movie: Movie) => (
                    <MovieCard
                        key={movie.id}
                        title={movie.title}
                        watched={movie.watched}
                        onToggle={() => toggleMovie(movie.id)}
                        onDelete={() => deleteMovie(movie.id)}
                    />
                ))}
            </ul>

            <p className="text-center text-gray-800 pt-4">
                {movies.length === 0 ? "Δεν υπάρχουν ταινίες." : `${movies.length} ταινίες`}
            </p>
        </div>
     </>
    )
}

export default MovieList;