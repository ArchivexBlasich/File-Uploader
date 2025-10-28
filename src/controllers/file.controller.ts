import { type Request, type Response } from 'express';
import multer from 'multer';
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

/*
Config of middleware that handle file form upload
*/
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}`);
  },
});
const uploadMiddleware = multer({ storage });

export { File, uploadMiddleware };
