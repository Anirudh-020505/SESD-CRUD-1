import 'dotenv/config';
import App from './app';
import PlayerRoutes from './routes/player.routes';
import GameRoutes from './routes/game.routes';
import ScoreRoutes from './routes/score.routes';
import AchievementRoutes from './routes/achievement.routes';
import AuthRoutes from './routes/auth.routes';

const app = new App([
    new PlayerRoutes(),
    new GameRoutes(),
    new ScoreRoutes(),
    new AchievementRoutes(),
    new AuthRoutes()
]);

app.listen();
