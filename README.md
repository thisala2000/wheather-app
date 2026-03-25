# Weather App 🌤️

A simple and beautiful weather application built with vanilla JavaScript and the OpenWeather API.

## Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature and weather conditions
- 💨 Show wind speed, humidity, and pressure
- 📱 Fully responsive design
- 🎨 Modern gradient UI with smooth animations
- ⚡ Real-time weather data from OpenWeather API

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- OpenWeather API key

### Setup Instructions

1. **Get an API Key:**
   - Go to [OpenWeather API](https://openweathermap.org/api)
   - Sign up for a free account
   - Go to your API keys section
   - Copy your API key

2. **Add API Key to the App:**
   - Open `app.js` file
   - Find this line: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key
   - Save the file

3. **Run the App:**
   - Open `index.html` in your web browser
   - Alternatively, use a local server:

     ```bash
     # Using Python 3
     python -m http.server 8000

     # Using Python 2
     python -m SimpleHTTPServer 8000

     # Using Node.js (with http-server installed)
     http-server
     ```

   - Open `http://localhost:8000` in your browser

## How to Use

1. Enter a city name in the search box
2. Click "Search" button or press Enter
3. View the current weather information for that city

## API Details

The app uses the **OpenWeather API** (Free Tier):

- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Parameters:
  - `q`: City name
  - `appid`: Your API key
  - `units=metric`: Temperature in Celsius

## Features Displayed

- **Temperature**: Current temperature in Celsius
- **Feels Like**: How the temperature feels
- **Humidity**: Percentage of humidity in the air
- **Wind Speed**: Speed of wind in meters per second
- **Pressure**: Atmospheric pressure in hPa
- **Weather Icon**: Visual representation of weather conditions
- **City & Country**: Location information
- **Date**: Current date

## File Structure

```
weather-app/
├── index.html        # Main HTML file
├── style.css         # Styling
├── app.js            # JavaScript logic
└── README.md         # Documentation
```

## Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling and animations
- **JavaScript (Vanilla)**: Logic and API calls
- **OpenWeather API**: Weather data

## Error Handling

The app handles the following errors:

- City not found
- Invalid API key
- Network errors
- Missing city input

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is free to use for personal and educational purposes.

## Tips

- The free tier of OpenWeather API is limited to 60 calls per minute
- For production use, consider upgrading your API plan
- Weather data is updated in real-time from OpenWeather servers
