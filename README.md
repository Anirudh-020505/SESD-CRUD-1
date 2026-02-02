# Arcade Vault

A gaming leaderboard and achievement tracking API built with Node.js, TypeScript, Express, and MongoDB.

## Features

- Full CRUD operations for Players, Games, Scores, and Achievements
- JWT-based authentication
- Search, filtering, sorting, and pagination
- Clean OOP architecture (Controllers → Services → Repositories)
- Input validation with express-validator
- Centralized error handling

## Tech Stack

- Node.js & TypeScript
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Project Structure

```
src/
├── controllers/     # Request handlers
├── services/        # Business logic
├── repositories/    # Data access layer
├── models/          # Mongoose schemas
├── routes/          # API route definitions
├── middlewares/     # Auth, validation, error handling
├── validators/      # Input validation rules
├── interfaces/      # TypeScript interfaces
├── errors/          # Custom exception classes
├── app.ts           # Express application
└── server.ts        # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
git clone <your-repo-url>
cd arcade-vault
npm install
```

### Configuration

Create a `.env` file:

```
MONGODB_URI=mongodb://localhost:27017/arcade-vault
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
PORT=8080
```

### Running

```bash
npm run dev     # Development with hot reload
npm run build   # Build for production
npm start       # Run production build
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login and get token |
| GET | /api/auth/me | Get current user (protected) |

### Players

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/players | List players (paginated) |
| GET | /api/players/top | Get top players |
| GET | /api/players/:id | Get player by ID |
| POST | /api/players | Create player |
| PUT | /api/players/:id | Update player |
| DELETE | /api/players/:id | Delete player |

### Games

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/games | List games (filter by genre, difficulty) |
| GET | /api/games/:id | Get game by ID |
| POST | /api/games | Create game |
| PUT | /api/games/:id | Update game |
| DELETE | /api/games/:id | Delete game |

### Scores

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/scores | List scores |
| GET | /api/scores/leaderboard | Global leaderboard |
| GET | /api/scores/leaderboard/:gameId | Game leaderboard |
| GET | /api/scores/player/:playerId | Player scores |
| GET | /api/scores/:id | Get score by ID |
| POST | /api/scores | Submit score |
| PUT | /api/scores/:id | Update score |
| DELETE | /api/scores/:id | Delete score |

### Achievements

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/achievements | List achievements |
| GET | /api/achievements/:id | Get achievement by ID |
| POST | /api/achievements | Create achievement |
| PUT | /api/achievements/:id | Update achievement |
| DELETE | /api/achievements/:id | Delete achievement |
| POST | /api/achievements/:id/unlock/:playerId | Unlock for player |

## Query Parameters

All list endpoints support:

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Field to sort by
- `order` - Sort order (asc/desc)
- `search` - Text search

Specific filters:
- Games: `genre`, `difficulty`
- Scores: `player`, `game`, `startDate`, `endDate`
- Achievements: `rarity`, `game`

## Example Requests

Create a player:
```bash
curl -X POST http://localhost:8080/api/players \
  -H "Content-Type: application/json" \
  -d '{"username": "proGamer", "email": "pro@gamer.com"}'
```

Get games with filters:
```bash
curl "http://localhost:8080/api/games?genre=rpg&difficulty=hard&page=1&limit=5"
```

Submit a score:
```bash
curl -X POST http://localhost:8080/api/scores \
  -H "Content-Type: application/json" \
  -d '{"player": "playerId", "game": "gameId", "score": 5000, "playTime": 300}'
```

## Error Handling

All errors return consistent JSON:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  }
}
```

## License

MIT
