import { Router } from 'express';
import passport from 'passport';
import { Auth } from '../controllers';
import { ROUTE } from '../models';

const authRouter = Router();

authRouter.get('/', (req, res, next) => {
  if (req.isAuthenticated()) {
    res.redirect(ROUTE.FOLDERS);
    return;
  }

  next();
});

authRouter.get('/sign-up', Auth.getSignUp);
authRouter.post('/sign-up', Auth.authUserValidation, Auth.postSignUp);
authRouter.get('/log-in', Auth.getLogIn);
authRouter.post(
  '/log-in',
  Auth.logInUserValidation,
  passport.authenticate('local', {
    successRedirect: ROUTE.FOLDERS,
    failureRedirect: ROUTE.LOG_IN,
  }),
);
authRouter.get('/log-out', Auth.getLogOut);

export { authRouter };
