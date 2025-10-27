import { Router } from 'express';
import multer from 'multer';
import { File } from '../controllers';
import type { AuthenticatedRequest } from '../models';

const fileRouter = Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const authReq = req as AuthenticatedRequest;
    cb(null, `uploads/${authReq.user?.email}`);
  },
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}`);
  },
});
const upload = multer({ storage });

fileRouter.get('/upload', File.Upload.get);
fileRouter.post('/upload', upload.single('file'), File.Upload.post);

export { fileRouter };
