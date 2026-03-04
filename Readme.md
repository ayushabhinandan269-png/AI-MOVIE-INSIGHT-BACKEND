# AI Movie Insight Builder – Backend

## Overview

This backend service powers the **AI Movie Insight Builder** application. It fetches movie data from the OMDb API, retrieves audience reviews, performs sentiment analysis, and returns structured insights for the frontend.

## Tech Stack

* Node.js
* Express.js
* Axios
* Cheerio (for scraping reviews)
* JavaScript (ES Modules)

## Features

* Fetch movie details using IMDb ID
* Retrieve audience reviews
* Perform sentiment classification
* Generate AI-based audience insight summary
* REST API for frontend integration

## API Endpoint

### Get Movie Insights

GET /api/movies/:id

Example:

GET /api/movies/tt0133093

Response:

{
"movie": {
"Title": "The Matrix",
"Year": "1999",
"Poster": "...",
"Plot": "...",
"Actors": "...",
"imdbRating": "8.7"
},
"reviews": [
"Amazing movie...",
"A groundbreaking sci-fi film..."
],
"sentiment": "Positive"
}

## Setup Instructions

1. Clone the repository

git clone <repo-url>

2. Navigate to backend folder

cd backend

3. Install dependencies

npm install

4. Create .env file

OMDB_API_KEY=your_api_key

5. Start the server

npm run dev

Server will run on:

http://localhost:5000

## Folder Structure

backend
│
controllers
services
routes
config
index.js

## Assumptions

* OMDb API provides reliable movie metadata.
* Sentiment analysis is simplified for demonstration.

## Future Improvements

* Advanced AI sentiment model
* Caching API responses
* Rate limiting
* Authentication for API usage

# livelink - 