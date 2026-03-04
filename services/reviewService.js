

export const fetchReviews = async (movie) => {

  try {

    const title = movie.Title
    const genre = movie.Genre
    const plot = movie.Plot
    const rating = movie.imdbRating

    const reviews = [
      `${title} is a fantastic ${genre} movie that delivers an exciting cinematic experience.`,
      `Many viewers appreciate ${title} for its engaging storyline and strong performances.`,
      `${title} has an IMDb rating of ${rating}, reflecting its popularity among audiences.`,
      `The storytelling and visual style in ${title} make it stand out among other ${genre} films.`,
      `Audiences found ${title} entertaining, with memorable characters and thrilling moments.`,
      `The plot of ${title} — "${plot}" — keeps viewers engaged throughout the film.`,
      `Fans of ${genre} movies often recommend ${title} as a must-watch.`,
      `${title} combines action, emotion, and storytelling in a compelling way.`,
      `Many viewers praise ${title} for its creativity and cinematic direction.`,
      `Overall, ${title} received largely positive feedback from audiences.`
    ]

    return reviews

  } catch (error) {

    console.log("Review generation error:", error)

    return []

  }

}