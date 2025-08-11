import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { Svg } from '../data/Svg';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies, fetchUpcoming } from '../redux/slices/movieSlice';

const LandingPage = () => {
  const dispatch = useDispatch();
  const {
    popular: { results: popularMovies = [] },
    upcoming: { results: upcomingMovies = [] },
    genreMap,
    loading: { popular: isLoadingPopular, upcoming: isLoadingUpcoming }
  } = useSelector(state => state.movies);

  const genreMapObj = new Map(genreMap);

  useEffect(() => {
    dispatch(fetchMovies());
    dispatch(fetchUpcoming());
  }, [dispatch]);

  return (
    <main className={`font-sans px-4 py-8 md:px-8 lg:px-16 xl:px-32`}>
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center gap-8 py-12">
        <div className="w-full lg: space-y-4">
          <h1 className="text-lg md:text-xl font-semibold text-blue-600">MOVIE TICKET PURCHASE #1</h1>
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-800 lg:py-8">
            Experience the Magic of Cinema: Book Your Tickets Today
          </h2>
          <p className="text-gray-600 text-lg ">
            Sign up and get the ticket with a lot of discount
          </p>
        </div>

        <div className="w-full max-w-129 mt-18 lg: lg:mt-0 lg:max-w-[40%] grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img
              className="w-full h-auto aspect-[4/3] object-cover rounded-t-3xl shadow-lg"
              src={`https://image.tmdb.org/t/p/w500${popularMovies[0]?.poster_path}`}
              alt="Movie scene 1"
              onError={(e) => { e.target.src = '/placeholder-movie.png'; }}
            />
            <img
              className="w-full h-auto aspect-[3.7/4] object-cover rounded-b-3xl shadow-lg"
              src={`https://image.tmdb.org/t/p/w500${popularMovies[2]?.poster_path}`}
              alt="Movie scene 3"
              onError={(e) => { e.target.src = '/placeholder-movie.png'; }}
            />
          </div>
          <div className="space-y-4">
            <img
              className="w-full h-auto aspect-[3.7/4] object-cover rounded-t-3xl shadow-lg"
              src={`https://image.tmdb.org/t/p/w500${popularMovies[1]?.poster_path}`}
              alt="Movie scene 2"
              onError={(e) => { e.target.src = '/placeholder-movie.png'; }}
            />
            <img
              className="w-full h-auto aspect-[4/3] object-cover rounded-b-3xl shadow-lg"
              src={`https://image.tmdb.org/t/p/w500${popularMovies[3]?.poster_path}`}
              alt="Movie scene 4"
              onError={(e) => { e.target.src = '/placeholder-movie.png'; }}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 font-semibold mb-2">WHY CHOOSE US</h2>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Unleashing the Ultimate Movie Experience
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Svg.Seald />
            </div>
            <h4 className="text-xl font-semibold mb-2">Guaranteed</h4>
            <p className="text-gray-600">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia voluptatem quisquam rem iste a
              dicta sed ut, ullam, dolores natus obcaecati.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Svg.CheckList />
            </div>
            <h4 className="text-xl font-semibold mb-2">Affordable</h4>
            <p className="text-gray-600">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia voluptatem quisquam rem iste a
              dicta sed ut, ullam, dolores natus obcaecati.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Svg.Massage />
            </div>
            <h4 className="text-xl font-semibold mb-2">24/7 customer support</h4>
            <p className="text-gray-600">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia voluptatem quisquam rem iste a
              dicta sed ut, ullam, dolores natus obcaecati.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Movies Section */}
      <section className="py-12 bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 font-semibold mb-2">MOVIES</h2>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Exciting Movies That Should Be Watched Today
          </h3>
        </div>

        <div className="relative">
          <div>
            {isLoadingPopular ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
              </div>
            ) : popularMovies.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>No popular movies found.</p>
              </div>
            ) : (
              <div className="flex space-x-6 w-max">
                {popularMovies.slice(0, 6).map((movie) => (
                  <div key={movie.id} className="w-[70vw] md:w-[40vw] lg:w-[22vw]">
                    <MovieCard
                      movie={movie}
                      genreMap={genreMapObj}
                      untuk={'landing'}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/movies/1"
            className="inline-flex items-center text-blue-700 font-semibold hover:text-blue-900 transition-colors"
          >
            View All
            <svg className="ml-2 w-5 h-5" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 10L2.5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12.5 5L17.5 10L12.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Upcoming Section */}
      <section className="py-16 bg-white">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="text-blue-600 font-semibold mb-2">UPCOMING</h2>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
              Exciting Movies Coming Soon
            </h3>
          </div>
        </div>

        <div className="relative">
          <div>
            {isLoadingUpcoming ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
              </div>
            ) : upcomingMovies.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>No upcoming movies found.</p>
              </div>
            ) : (
              <div className="flex space-x-6 w-max">
                {upcomingMovies.slice(0, 6).map((movie) => (
                  <div key={movie.id} className="w-[70vw] md:w-[40vw] lg:w-[22vw]">
                    <MovieCard
                      movie={movie}
                      genreMap={genreMapObj}
                      untuk={'landing'}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/upcoming/1"
            className="inline-flex items-center text-blue-700 font-semibold hover:text-blue-900 transition-colors"
          >
            View All
            <svg className="ml-2 w-5 h-5" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 10L2.5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12.5 5L17.5 10L12.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative my-16 rounded-2xl p-8 pb-16 bg-blue-700 text-white overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-6">
            Subscribe to our newsletter
          </h2>

          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="flex-grow px-4 py-3 rounded-md text-white bg-blue-600 border border-blue-400 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="flex-grow px-4 py-3 rounded-md text-white bg-blue-600 border border-blue-400 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 rounded-md font-semibold transition-colors"
            >
              Subscribe Now
            </button>
          </form>
        </div>

        <div className="absolute -right-30 -bottom-50 w-60 h-60 rounded-full border-8 border-white"></div>
      </section>
    </main>
  );
};

export default LandingPage;