# Weather Explorer

![Feature Name](./screenshots/home.png)

A full-stack, production-ready weather application that provides real-time weather data, 5-day forecasts, interactive maps, YouTube video integration, and comprehensive data export capabilities. Built without any mock data, every piece of information is sourced from live APIs and persisted in a PostgreSQL database.

## Features

*   **Live Weather Data:** Accurate real-time weather and 5-day forecasts fetched from OpenWeatherMap.
*   **Air Quality Index:** Live AQI indicator and labels.
*   **Interactive Mapping:** Embedded Leaflet.js map with OpenStreetMap tiles pinpointing the searched location.
*   **YouTube Integration:** Automatically fetches travel and tourism videos related to the searched location via the YouTube Data API v3.
*   **Database Persistence:** Save, update, and delete weather searches using a PostgreSQL database and Prisma ORM.
*   **Data Export:** Export your saved history to JSON, CSV, XML, Markdown, or PDF formats directly from the browser.
*   **Responsive Design:** A beautiful, animated UI built with Tailwind CSS v3, fully responsive across all devices.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18 + Vite + TypeScript |
| **Styling** | Tailwind CSS v3 |
| **HTTP Client** | Axios |
| **Map** | React-Leaflet + Leaflet.js (OpenStreetMap tiles) |
| **Backend** | Node.js + Express.js + TypeScript |
| **Database** | PostgreSQL + Prisma ORM |
| **Validation** | Zod (Frontend & Backend) |
| **PDF Export** | pdfkit |
| **CSV Export** | json2csv |
| **XML Export** | xmlbuilder2 |

## Prerequisites

*   Node.js 18+
*   PostgreSQL running locally or via a cloud provider
*   OpenWeatherMap API Key
*   YouTube Data API v3 Key

## Setup Steps

1.  **Clone repo**
    ```bash
    git clone <repository_url>
    cd weather-app
    ```

2.  **Backend Setup (Terminal 1)**
    ```bash
    cd server
    npm install
    ```
    Set up `server/.env` (already done if using provided scripts).
    ```bash
    npm run db:migrate
    npm run dev
    ```

3.  **Frontend Setup (Terminal 2)**
    ```bash
    cd client
    npm install
    ```
    Set up `client/.env` (already done if using provided scripts).
    ```bash
    npm run dev
    ```

4.  **Analytics Service Setup (Terminal 3)**
    ```bash
    cd analysis
    pip install -r requirements.txt
    ```
    Download `GlobalWeatherRepository.csv` from Kaggle and place it in `analysis/data/`.
    ```bash
    uvicorn src.main:app --reload --port 8000
    ```

## API Documentation

### Weather CRUD Endpoints (`/api/weather`)

*   `POST /api/weather`
    *   **Body:** `{ "location": "London", "dateFrom": "2023-10-01", "dateTo": "2023-10-05" }`
    *   **Response:** JSON of created `WeatherRecord`.
*   `GET /api/weather`
    *   **Response:** Array of all saved `WeatherRecord`s ordered by `createdAt` descending.
*   `GET /api/weather/:id`
    *   **Response:** Single `WeatherRecord` object.
*   `PUT /api/weather/:id`
    *   **Body:** `{ "location": "Paris" }` (Updates and re-fetches live data for new location)
    *   **Response:** Updated `WeatherRecord`.
*   `DELETE /api/weather/:id`
    *   **Response:** `{ "message": "Record deleted successfully" }`

### Live Data Endpoints

*   `GET /api/weather/live?location=STRING`
*   `GET /api/weather/live/coordinates?lat=FLOAT&lon=FLOAT`
    *   **Response:** Combined object of `current` weather, `forecast` (5 daily entries), and `airQuality`.

### External Integrations

*   `GET /api/youtube?location=STRING`
    *   **Response:** Array of video objects `{ videoId, title, thumbnail, channelName }`.
*   `GET /api/export?format=json|csv|xml|markdown|pdf`
    *   **Response:** Triggers a file download in the browser with the requested format.

## Screenshots

*   **Home / Search**
    ![Home / Search](./screenshots/search.png)
*   **Current Weather Card**
    ![Current Weather Card](./screenshots/current_weather.png)
*   **5-Day Forecast**
    ![5-Day Forecast](./screenshots/forecast.png)
*   **Map View**
    ![Map View](./screenshots/map.png)
*   **YouTube Videos**
    ![YouTube Videos](./screenshots/youtube.png)
*   **History Table**
    ![History Table](./screenshots/history.png)
*   **Export Feature**
    ![Export Feature](./screenshots/export.png)

## About

**Built by Aryan | VIT-AP University | B.Tech CSE (AI & ML)**

**PM Accelerator** is a product management training program that equips aspiring and experienced PMs with real-world skills, mentorship, and a global community to accelerate their careers in product management. Learn more on [LinkedIn](https://linkedin.com/company/pmaccelerator).
