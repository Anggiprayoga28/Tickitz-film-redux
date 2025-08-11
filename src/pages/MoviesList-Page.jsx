import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
    fetchMovies,
    fetchUpcoming,
    fetchMoviesByGenre,
    fetchMoviesBySearch,
    resetSearchResults
} from '../redux/slices/movieSlice';
import MovieCard from '../components/MovieCard';

const MoviesListPage = () => {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('popular');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeGenre, setActiveGenre] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = parseInt(searchParams.get('page')) || 1;

    const {
        popular: { results: popularMovies = [], total_pages: popularTotalPages },
        upcoming: { results: upcomingMovies = [], total_pages: upcomingTotalPages },
        byGenre: { results: byGenreMovies = [], total_pages: byGenreTotalPages },
        bySearch: { results: bySearchMovies = [], total_pages: bySearchTotalPages, query },
        genreMap,
        loading: { popular: isLoadingPopular, upcoming: isLoadingUpcoming, byGenre: isLoadingByGenre, bySearch: isLoadingBySearch },
        error
    } = useSelector(state => state.movies);


    const genreMapObj = new Map(genreMap);

   
    const getDisplayedMovies = () => {
        if (bySearchMovies.length > 0 && query ) return bySearchMovies;
        if (activeGenre) return byGenreMovies;
        return activeTab === 'popular' ? popularMovies : upcomingMovies;
    };

    const displayedMovies = getDisplayedMovies();

   
    const getTotalPages = () => {
        if (searchQuery) return bySearchTotalPages;
        if (activeGenre) return byGenreTotalPages;
        return activeTab === 'popular' ? popularTotalPages : upcomingTotalPages;
    };

    const totalPages = getTotalPages();


    const isLoading =
        (activeTab === 'popular' && isLoadingPopular) ||
        (activeTab === 'upcoming' && isLoadingUpcoming) ||
        (activeGenre && isLoadingByGenre) ||
        (searchQuery && isLoadingBySearch);

    useEffect(() => {
        if (activeTab === 'popular') {
            dispatch(fetchMovies(currentPage));
        } else if (activeTab === 'upcoming') {
            dispatch(fetchUpcoming(currentPage));
        }
    }, [activeTab, currentPage, dispatch]);

    useEffect(() => {
        if (activeGenre) {
            dispatch(fetchMoviesByGenre({ genreId: activeGenre, page: currentPage }));
        }
    }, [activeGenre, currentPage, dispatch]);

    useEffect(() => {
        if (searchQuery) {
            const timer = setTimeout(() => {
                dispatch(fetchMoviesBySearch({ query: searchQuery, page: currentPage }));
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            dispatch(resetSearchResults());
        }
    }, [searchQuery, currentPage, dispatch]);

    const handlePageChange = (newPage) => {
        setSearchParams({ page: newPage });
        window.scrollTo({ top: 50, behavior: 'smooth' });
    };

    const Pagination = () => {
        const pagesToShow = 5;
        let startPage = Math.max(1, currentPage - Math.floor(pagesToShow / 2));
        let endPage = Math.min(totalPages, startPage + pagesToShow - 1);

        if (endPage - startPage + 1 < pagesToShow) {
            startPage = Math.max(1, endPage - pagesToShow + 1);
        }

        return (
            <div className="flex justify-center gap-2 mt-8">
                {currentPage > 1 && (
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300"
                    >
                        Previous
                    </button>
                )}

                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => handlePageChange(1)}
                            className={`px-4 py-2 rounded-md ${1 === currentPage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            1
                        </button>
                        {startPage > 2 && <span className="px-4 py-2">...</span>}
                    </>
                )}

                {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map((page) => (
                    <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-4 py-2 rounded-md ${page === currentPage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    >
                        {page}
                    </button>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && <span className="px-4 py-2">...</span>}
                        <button
                            onClick={() => handlePageChange(totalPages)}
                            className={`px-4 py-2 rounded-md ${totalPages === currentPage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                {currentPage < totalPages && (
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300"
                    >
                        Next
                    </button>
                )}
            </div>
        );
    };

    return (
        <>
            <img
                className="absolute -z-1 h-66 md:h-88 lg:h-[30vw] w-full object-cover"
                src="/background.png"
                alt="Cinema background"
                onError={(e) => { e.target.src = '/placeholder-hero.png'; }}
            />

            <section className="h-66 md:h-88 lg:h-[30vw] py-[10%] md:px-[8vw] bg-black/40">
                <div className="flex flex-col justify-around h-full">
                    <h1 className='text-white black text-xs md:text-[1.5vw]'>LIST MOVIE OF THE WEEK</h1>
                    <h2 className='text-white black text-4xl md:text-[4vw]'>
                        Experience the Magic of <br /> Cinema: Book Your Tickets<br />Today
                    </h2>
                </div>
            </section>

            <div className="container mx-auto px-4 py-8">
                {/* Search and Filter */}
                <div className="mb-8 md:flex gap-6">
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Cari Event</p>
                        <div className="search-input-container relative">
                            <div className="absolute top-3 left-2">
                                <svg
                                    width="21"
                                    height="21"
                                    viewBox="0 0 21 21"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle
                                        cx="9.76639"
                                        cy="9.76688"
                                        r="8.98856"
                                        stroke="#A0A3BD"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M16.0181 16.4854L19.5421 20.0002"
                                        stroke="#A0A3BD"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search movies..."
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setSearchParams({ page: 1 });
                                }}
                            />
                        </div>
                    </div>

                    <div className="filter-container mt-4 md:mt-0 flex-1">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Filter</p>
                        <ul className="filter-buttons flex flex-wrap gap-2">
                            {genreMap.map(([id, name]) => (
                                <li
                                    key={id}
                                    className={`px-4 py-2 rounded-xl cursor-pointer transition-colors ${activeGenre === id
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                        }`}
                                    onClick={() => {
                                        setActiveGenre(activeGenre === id ? null : id);
                                        setSearchQuery('');
                                        setSearchParams({ page: 1 });
                                    }}
                                >
                                    {name}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Error Handling */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {typeof error === 'string' ? error : 'An error occurred'}
                    </div>
                )}

                {/* Movies Grid */}
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : displayedMovies.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <p>No movies found. Try adjusting your search or filters.</p>
                    </div>
                ) : (
                    <div className="movies-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {displayedMovies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                genreMap={genreMapObj}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && displayedMovies.length > 0 && <Pagination />}
            </div>
        </>
    );
};

export default MoviesListPage;