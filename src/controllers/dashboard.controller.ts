import { type Request, type Response } from 'express';
import { RENDER } from '../models';
import { ROUTE } from '../models/routes';

class Dashboard {
  static async get(req: Request, res: Response) {
    res.render(
      RENDER.DASHBOARD,
      { routes: ROUTE },
    );
  }
}

export { Dashboard };
