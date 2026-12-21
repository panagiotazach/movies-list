import MovieList from "./assets/components/MovieList.tsx";


const App = () => {
  return (
      <div className="min-h-screen bg-gray-400 py-12">
        <h1 className="text-center text-3xl font-bold">Οι ταινίες μου</h1>
        <p className="text-center text-gray-700">Ταινίες που θέλω να δω</p>

        <MovieList/>
      </div>
  )
}

export default App