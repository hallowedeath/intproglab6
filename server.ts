import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { db } from './_helpers/db';
import errorHandler from './_middleware/error-handler';
import accountsController from './accounts/accounts.controller';

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors());

// API routes
app.use('/accounts', accountsController);

// Global error handler
app.use(errorHandler);

// Initialize DB and start server
db.initialize()
    .then(() => {
        const port = process.env.NODE_ENV === 'production' ? (process.env.PORT || 80) : 4000;
        app.listen(port, () => console.log('Server listening on port ' + port));
    })
    .catch((err: any) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });