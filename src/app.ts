import express from 'express';
import { connect } from 'mongoose';
import { Routes } from './interfaces/routes.interface';
import { errorMiddleware } from './middlewares/error.middleware';

class App {
    public app: express.Application;
    public port: number;

    constructor(routes: Routes[]) {
        this.app = express();
        this.port = parseInt(process.env.PORT || '8080');
        this.initMiddlewares();
        this.initRoutes(routes);
        this.initErrorHandler();
        this.connectDB();
    }

    private initMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private initRoutes(routes: Routes[]) {
        this.app.get('/health', (req, res) => {
            res.json({ status: 'ok', timestamp: new Date().toISOString() });
        });

        routes.forEach(route => {
            this.app.use('/', route.router);
        });
    }

    private initErrorHandler() {
        this.app.use(errorMiddleware);
    }

    private async connectDB() {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            console.error('MONGODB_URI not set');
            process.exit(1);
        }

        try {
            await connect(uri);
            console.log('Database connected');
        } catch (err) {
            console.error('Database connection failed:', err);
            process.exit(1);
        }
    }

    public listen() {
        this.app.listen(this.port, () => {
            console.log(`Server running on http://localhost:${this.port}`);
        });
    }
}

export default App;
