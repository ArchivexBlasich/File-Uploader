import { Router } from 'express';
import { File, uploadMiddleware } from '../controllers';

const fileRouter = Router();

fileRouter.get('/upload', File.Upload.get);
fileRouter.post('/upload', uploadMiddleware.single('file'), File.Upload.post);

export { fileRouter };
