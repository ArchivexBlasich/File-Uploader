import { type Request, type Response } from 'express';
import { RENDER, ROUTE } from '../models';

class File {
  static Upload = {

    async get(req: Request, res: Response) {
      res.render(
        RENDER.UPLOAD_FILE,
        { routes: ROUTE },
      );
    },

    async post(req: Request, res: Response) {
      console.warn(req.file);
      res.redirect(ROUTE.DASHBOARD);
    },

  };
}

export { File };
