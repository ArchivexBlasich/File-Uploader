import { type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import { ROUTE, type AuthenticatedRequest } from '../models';
import { prisma } from '../db/prismaPool';

/*
{
  fieldname: "file",
  originalname: "CV.pdf",
  encoding: "7bit",
  mimetype: "application/pdf",
  destination: "uploads/",
  filename: "file-1761695642233-763330902",
  path: "uploads/file-1761695642233-763330902",
  size: 123913,
}
*/

class File {
  static Upload = {

    async post(req: Request, res: Response, next: NextFunction) {
      const authReq = req as AuthenticatedRequest;

      if (!authReq.user) {
        res.redirect(ROUTE.LOG_IN);
        return;
      }

      if (!req.file) {
        res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
        return;
      }

      try {
        const _newFile = await prisma.file.create({
          data: {
            name: req.file.originalname,
            mimeType: req.file.mimetype,
            sizeBytes: req.file.size,
            folderId: req.body.currentFolder || null,
            userId: authReq.user.id,
          },
        });

        res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
      } catch (error) {
        console.error('Error creating the file:', error);

        next(error);
      }

      console.warn(req.file);
      console.warn(req.body.currentFolder);
      res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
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
