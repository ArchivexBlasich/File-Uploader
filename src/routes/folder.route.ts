import { Router } from 'express';
import { Folder } from '../controllers';

const folderRouter = Router();

folderRouter.post('/', Folder.folderNameValidation, Folder.post);
folderRouter.patch('/:id', Folder.updateFolderNameValidation, Folder.patch);
folderRouter.delete('/:id', Folder.delete);
folderRouter.get('/new', Folder.New.get);
folderRouter.get('/update/:id', Folder.Update.get);

export { folderRouter };
