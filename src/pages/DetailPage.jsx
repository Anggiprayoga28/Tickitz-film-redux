import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CinemaSelection from "../components/CinemaSelection";
import Sponsor from "../data/Sponsor";
import { DateData, LocationData, TimeData } from "../DB/DataSet";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieDetails } from "../redux/slices/movieDetailSlice";
import { selectDate, selectTime, selectLocation } from '../redux/slices/selectedSlice';

function DetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [selec, setSelect] = useState(0);

  console.log('Component render - ID:', id, typeof id);

  const timeList = TimeData();
  const dateList = DateData;
  const locationList = LocationData;

  const { movie, showtimes, loading, error } = useSelector(
    (state) => state.movieDetails
  );

  const {
    selectedDate,
    selectedTime,
    selectedLocation,
    // selectedCinema,
    // selectedSeats,
    // totalPrice,
  } = useSelector((state) => state.selected);

  useEffect(() => {
    console.log('useEffect triggered - ID:', id, typeof id);
    console.log('useParams result:', useParams());
    
    if (id) {
      console.log('Dispatching fetchMovieDetails with ID:', id);
      dispatch(fetchMovieDetails(id));
    } else {
      console.log('ID is falsy:', id);
    }
  }, [id, dispatch]);

  // Fixed handlers - menggunakan action creators yang benar
  const handleDateChange = (e) => {
    dispatch(selectDate(e.target.value));
  };

  const handleTimeChange = (e) => {
    dispatch(selectTime(e.target.value));
  };

  const handleLocationChange = (e) => {
    const selected = showtimes?.locations?.find(
      (loc) => loc.id === parseInt(e.target.value)
    );
    setSelect(e.target.value);
    dispatch(selectLocation(selected));
  };

  // Early return jika id belum tersedia
  if (!id) {
    return (
      <div className="flex justify-center items-center py-12 h-screen w-screen">
        <div>Loading page...</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12 h-screen w-screen">
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }

  // Jika movie masih null setelah loading selesai
  if (!movie) {
    return (
      <div className="text-center text-gray-500 py-12">
        <p>Movie not found</p>
        <Link to="/" className="text-blue-600 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const poster = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;
  const backdrop = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  return (
    <main className="relative px-8 flex flex-col items-center mb-44 lg:mb-[20vw]">
      {backdrop && (
        <img
          src={backdrop}
          alt={movie.title}
          className="absolute right-0 left-0 w-full aspect-[4/4] md:aspect-[10/4] object-cover brightness-[50%] -z-1"
        />
      )}
      <div className="w-[90%] min-h-[65vh] relative top-44 md:top-[20vw] rounded-2xl">
        <div className="mb-12 flex flex-col md:flex-row md:gap-8 items-center md:items-end">
          {poster && (
            <img
              className="rounded-xl brightness-110 md:w-[30vw]"
              style={{ boxShadow: "0 0 33px rgba(0,0,0,1)" }}
              src={poster}
              alt={`image: ${movie.title}`}
            />
          )}
          <section className="flex flex-col items-center md:justify-between md:items-start md:h-[50%] md:w-full">
            <h1 className="my-4 md:my-0 lg:text-[3vw] text-2xl font-semibold tracking-wider md:text-[calc(15px+1vw)]">
              {movie.title}
            </h1>
            <div className="movie-categories flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="lg:text-xl lg:my-4 md:text-[1vw] bg-gray-50 text-gray-400 rounded-full px-2 py-1 md:py-2 md:px-6"
                >
                  {genre.name || "Unknown Genre"}
                </span>
              ))}
            </div>
            <nav className="flex justify-between w-full md:text-[calc(5px+1vw)]">
              <div className="flex flex-col gap-4">
                <div className="min-w-fit gap-y-2 md:flex md:flex-col">
                  <h3 className="text-gray-400">Release date</h3>
                  <p>{movie.release_date || "-"}</p>
                </div>
                <div className="min-w-fit gap-y-2 md:flex md:flex-col">
                  <h3 className="text-gray-400">Duration</h3>
                  <p>
                    {movie.runtime
                      ? `${Math.floor(movie.runtime / 60)} hour, ${Math.floor(
                          movie.runtime % 60
                        )} minutes`
                      : "-"}
                  </p>
                </div>
              </div>
              <div className="max-w-[60%] flex flex-col gap-4">
                <div className="min-w-fit gap-y-2 md:flex md:flex-col">
                  <h3 className="text-gray-400">Directed by</h3>
                  <p>{movie.director || "Unknown"}</p>
                </div>
                <div className="min-w-fit gap-y-2 md:flex md:flex-col">
                  <h3 className="text-gray-400">Casts</h3>
                  <p>{movie.cast?.join(", ") || "Not Available"}</p>
                </div>
              </div>
            </nav>
          </section>
        </div>
        <h2 className="text-2xl mb-3 md:text-4xl">Synopsis</h2>
        <p className="text-gray-400 text-base/8 mb-12 md:text-xl">
          {movie.overview}
        </p>

        <section>
          <h2 className="hidden md:block text-5xl my-12">Book Tickets</h2>
          <h2 className="font-bold text-center md:hidden tracking-wider text-lg my-4">
            Showtimes and Tickets
          </h2>

          {/* Filters */}
          <nav className="w-full flex flex-col gap-4 md:flex-row md:justify-between ">
            <div className="flex-1">
              <label className="hidden mb-3 md:block text-2xl">
                Choose Date
              </label>
              <div className="bg-gray-100 px-8 py-4 rounded-lg ">
                <select
                  className="w-full pl-4 outline-0"
                  value={selectedDate}
                  onChange={handleDateChange}
                >
                  <option value="">Select Date</option>
                  {dateList.map((data, i) => (
                    <option key={i} value={data}>
                      {data}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex-1">
              <label className="hidden mb-3 md:block text-2xl">
                Choose Time
              </label>
              <div className="bg-gray-100 px-8 py-4 rounded-lg ">
                <select
                  className="w-full pl-4 outline-0"
                  value={selectedTime}
                  onChange={handleTimeChange}
                >
                  <option value="">Select Time</option>
                  {timeList.map((data, i) => (
                    <option key={i} value={data}>
                      {data}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex-1">
              <label className="hidden mb-3 md:block text-2xl">
                Choose Location
              </label>
              <div className="bg-gray-100 px-8 py-4 rounded-lg">
                <select
                  className="w-full pl-4 outline-0"
                  value={selectedLocation?.id || ""}
                  onChange={handleLocationChange}
                >
                  <option value="">Select Location</option>
                  {locationList.map((data) => (
                    <option key={data.id} value={data.id}>
                      {data.loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="bg-blue-600 text-white px-8 py-4 mt-4 h-fit md:w-[20%] self-end w-full rounded-lg">
              Filter
            </button>
          </nav>

          {/* Cinema List */}
          <nav className="flex flex-col gap-12 mt-12">
            {locationList[selec] && locationList[selec].anu && 
              locationList[selec].anu.map((sponsor) => (
                <CinemaSelection
                  key={sponsor.id}
                  alamat={locationList[selec].loc}
                  name={sponsor.name}
                  svg={<sponsor.svg />}
                />
              ))
            }
          </nav>

          {/* Book Now */}
          <button className="mb-28 bg-blue-600 my-8 md:my-10 w-full py-6 lg:py-8 px-18 rounded-xl text-white text-2xl mx-auto">
            <Link to={`/order/${movie.id}`}>Book Now</Link>
          </button>
        </section>
      </div>
    </main>
  );
}

export default DetailPage;