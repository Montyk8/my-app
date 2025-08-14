import { useParams } from "react-router-dom";
import { MOVIES } from "../home/movies.data";
import { useMemo, lazy, Suspense, useState } from "react";


const LazyMovieComments = lazy(() => 
  import('./MovieComments').then(c => ({
    default: c.MovieComments
  }))
)


export function MovieDetails() {
  const [showTrailer, setShowTrailer] = useState(false);
  const [currentEpisode, setCurrentEpisode] = useState(null);
  const { id } = useParams();

  const movie = useMemo(() => {
    return MOVIES.find((movie) => movie.trailerYoutubeId === id);
  }, [id]);

  if (!movie) return <p>Movie not found!</p>;



  return (
    <div className="p-4 bg-black min-h-screen w-[1855px]">
      <div className="max-w-4xl mx-auto">
        {/* Обёртка для изображения с обработкой ошибок */}
        {/* <div className="mb-8 relative">
          <img
            src={movie.image}
            alt={movie.name}
            className="w-full max-h-[70vh] object-contain rounded-lg shadow-lg"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/placeholder.jpg"; // путь к изображению-заглушке
              e.target.className = "w-full h-64 bg-gray-200 object-contain";
            }}
          />
        </div> */}

        <h1 className="text-3xl font-bold dark:text-white mb-2">
          {movie.name}
        </h1>
        <div className="text-xl dark:text-gray-300 mb-6">
          Rating: {movie.rating}
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold dark:text-white mb-4">
            Трейлер
          </h2>
          <button
            className="bg-blue-500 p-5 hover:p-6"
            onClick={() => setShowTrailer(true)}
          >
            1 серия
          </button>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
            {movie.series.map((episode) => (
              <button
                key={episode.num}
                className={`py-3 px-4 rounded-lg transition-all text-white ${
                  currentEpisode?.num === episode.num
                    ? "bg-blue-600"
                    : "bg-blue-500 hover:bg-blue-400"
                }`}
                onClick={() => setCurrentEpisode(episode)}
              >
                {episode.title}
              </button>
            ))}
          </div>
          <div>
            {currentEpisode && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Сейчас играет: {currentEpisode.title}
                </h3>
                <video
                  controls
                  autoPlay
                  className="w-full rounded-lg"
                  src={currentEpisode.file} // Убедитесь, что файлы в public/videos/
                >
                  Ваш браузер не поддерживает HTML5 видео.
                </video>
              </div>
            )}
          </div>
          {showTrailer && (
            <iframe
              width="100%"
              height="450"
              src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}`}
              title={`${movie.name} trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          )}
          <div className="mb-8">
            <img
              className="w-2/3 md:w-1/3 rounded-xl shadow-lg object-cover"
              src={movie.image}
              alt={movie.name}
              width={400}
              height={400}
            />
          </div>
          <Suspense fallback={<div>Loading...</div>}>
            <LazyMovieComments />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
