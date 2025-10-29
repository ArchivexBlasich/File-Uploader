import { Router } from 'express';
import { File } from '../controllers';
import { uploadMiddleware } from '../configs/multer.config';

const fileRouter = Router();

fileRouter.post('/upload', uploadMiddleware.single('file'), File.Upload.post);
fileRouter.get('/:id', File.get);

export { fileRouter };
