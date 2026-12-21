import { useState } from "react";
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

    const [movies, setMovies] = useState<Movie[]>(initialMovies);

    return (
     <>
        <div className="mx-auto mt-8 max-w-md">
            <ul className="space-y-2">
                {movies.map((movie: Movie) => (
                    <MovieCard
                        key={movie.id}
                        title={movie.title}
                        watched={movie.watched}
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