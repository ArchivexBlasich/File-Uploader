import './configs/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'node:path';
import session from 'express-session';
import passport from 'passport';
import methodOverride from 'method-override';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import {
  authRouter, dashboardRouter, fileRouter, folderRouter,
} from './routes';
import { initializePassport } from './configs/passport.config';
import { prisma } from './db/prismaPool';
import { Auth } from './controllers';

if (!process.env.COOKIE_SECRET) {
  console.error('Define a COOKIE_SECRET and DB_URL env variable');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT ?? 8080;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(
  methodOverride((req: Request, _res: Response) => {
    if (req.body && typeof req.body === 'object' && '_method' in req.body) {
      const method = req.body._method;
      delete req.body._method;
      return method;
    }

    return undefined;
  }),
);

app.use(session({
  secret: process.env.COOKIE_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 },
  store: new PrismaSessionStore(
    prisma,
    {
      checkPeriod: 2 * 60 * 1000, // ms
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    },
  ),
}));

initializePassport(passport);
app.use(passport.session());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', authRouter);

app.use(Auth.isAuth);

app.use('/dashboard', dashboardRouter);
app.use('/files', fileRouter);
app.use('/folder', folderRouter);

app.use((req: Request, res: Response) => {
  res.status(404).send('Sorry, the requested resource was not found.');
});

app.use((err: Error & { status?: number }, req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);

  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    error: message,
  });
});

app.listen(PORT, (error) => {
  if (error) throw error;

  console.warn(`Server listening. http://localhost:${PORT}`);
});
