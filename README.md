# Digimon Name and Level Search

A simple web application to search for Digimon by name or level using the Digimon API.

## Features

- Search Digimon by name (e.g., "Agumon")
- Search Digimon by level (e.g., "Rookie", "Champion")
- Displays Digimon cards with image, name, and level
- Dynamic list of available levels loaded from the API
- Responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Digimon API (https://digimon-api.vercel.app/)

## How to Use

1. Open `index.html` in a web browser.
2. Enter a Digimon name or level in the respective input fields.
3. Click the "Search" button.
4. View the results in the card format below.

### Running with Local Server (Recommended)

For better compatibility, especially with fetch requests:

1. Ensure Node.js is installed.
2. Run `node server.js` in the project directory.
3. Open `http://localhost:3000` in your browser.

## API Information

This app uses the Digimon API by Shadow Smith (https://digimon-api.vercel.app/).

- Base URL: `https://digimon-api.vercel.app/api/digimon`
- Endpoints:
  - `/api/digimon` - Get all Digimon
  - `/api/digimon/name/{name}` - Search by name
  - `/api/digimon/level/{level}` - Search by level

Each Digimon object contains:
- `name`: Digimon's name
- `img`: Image URL
- `level`: Digimon's level

## File Structure

```
DigimonAPI/
├── index.html      # Main HTML file
├── style.css       # CSS styles
├── script.js       # JavaScript functionality
└── server.js       # Local server (optional)
```

## License

This project is for educational purposes. The Digimon API data and images belong to their respective owners.