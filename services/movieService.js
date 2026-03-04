import axios from "axios"

export const fetchMovieDetails = async (id) => {

  const response = await axios.get(
    `http://www.omdbapi.com/?i=${id}&apikey=${process.env.OMDB_API_KEY}`
  )

  return response.data
}