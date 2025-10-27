import bcrypt from 'bcryptjs';
import { type Request, type Response, type NextFunction } from 'express';
import { safeParse } from 'valibot';
import { authSchema, loginSchema, RENDER } from '../models';
import { prisma } from '../db/prismaPool';
import 'express-session';
import { ROUTE } from '../models/routes';

declare module 'express-session' {
  interface SessionData {
    flash?: { [key: string]: string[] };
  }
}

class Auth {
  static getSignUp(req: Request, res: Response) {
    res.render(RENDER.SIGN_UP, { routes: ROUTE });
  }

  static async postSignUp(req: Request, res: Response, next: NextFunction) {
    try {
      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      await prisma.user.create({
        data: {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          email: req.body.email,
          password: hashedPassword,
        },
      });
      res.redirect(ROUTE.LOG_IN);
    } catch (error) {
      next(error);
    }
  }

  static authUserValidation(req: Request, res: Response, next: NextFunction) {
    const result = safeParse(authSchema, req.body);

    if (!result.success) {
      res.render(RENDER.SIGN_UP, { errors: result.issues, routes: ROUTE });
      return;
    }

    next();
  }

  static logInUserValidation(req: Request, res: Response, next: NextFunction) {
    const result = safeParse(loginSchema, req.body);

    if (!result.success) {
      res.render(RENDER.LOG_IN, { errors: result.issues, routes: ROUTE });
      return;
    }

    next();
  }

  static getLogIn(req: Request, res: Response) {
    res.render(RENDER.LOG_IN, { routes: ROUTE });
  }

  static isAuth(req: Request, res: Response, next: NextFunction) {
    if (req.isAuthenticated()) {
      next();
    } else {
      res.redirect(ROUTE.LOG_IN);
    }
  }

  static getLogOut(req: Request, res: Response, next: NextFunction) {
    req.logout((err) => {
      if (err) {
        next(err);
        return;
      }
      res.redirect(ROUTE.LOG_IN);
    });
  }
}

export { Auth };
