import { Router } from 'express';
import { Folder } from '../controllers';

const folderRouter = Router();

folderRouter.get('/update/:id', Folder.Update.get);

folderRouter.get('/', Folder.get);
folderRouter.get('/:id', Folder.get);

folderRouter.post('/', Folder.folderNameValidation, Folder.post);
folderRouter.patch('/:id', Folder.updateFolderNameValidation, Folder.patch);
folderRouter.delete('/:id', Folder.delete);

export { folderRouter };
