import { Router } from 'express';
import { File, uploadMiddleware } from '../controllers';

const fileRouter = Router();

fileRouter.post('/upload', uploadMiddleware.single('file'), File.Upload.post);

export { fileRouter };
