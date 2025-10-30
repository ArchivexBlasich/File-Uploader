import { type NextFunction, type Request, type Response } from 'express';
import { safeParse } from 'valibot';
import {
  folderSchema, RENDER, ROUTE, type AuthenticatedRequest,
} from '../models';
import { prisma } from '../db/prismaPool';

class Folder {
  static async get(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
      return;
    }

    try {
      if (!req.params.id) {
        const userWithRootItems = await prisma.user.findUnique({
          where: { id: authReq.user.id },
          include: {
            folders: {
              where: { parentId: null },
            },
            files: {
              where: { folderId: null },
            },
          },
        });
        res.render(RENDER.FOLDERS, {
          title: 'Root',
          folders: userWithRootItems?.folders || [],
          routes: ROUTE,
          currentFolder: null,
          isRoot: true,
          files: userWithRootItems?.files || [],
        });
      } else {
        const folder = await prisma.folder.findUnique({
          where: {
            id: req.params.id,
            userId: authReq.user.id,
          },
          include: {
            children: true,
            files: true,
          },
        });

        res.render(RENDER.FOLDERS, {
          title: folder?.name,
          folders: folder?.children || [],
          routes: ROUTE,
          currentFolder: folder,
          isRoot: false,
          files: folder?.files || [],
        });
      }
    } catch (error) {
      console.error('Error creating the folder:', error);

      next(error);
    }
  }

  static async post(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
      return;
    }

    try {
      const _newFolder = await prisma.folder.create({
        data: {
          name: req.body.folderName,
          userId: authReq.user?.id,
          parentId: req.body.currentFolder || null,
        },
      });

      res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
    } catch (error) {
      console.error('Error creating the folder:', error);

      next(error);
    }
  }

  static async patch(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
      return;
    }

    try {
      const updatedFolder = await prisma.folder.update({
        where: {
          id: req.params.id,
          userId: authReq.user.id,
        },
        data: {
          name: req.body.folderName,
        },
      });
      res.redirect(`${ROUTE.FOLDERS}${(updatedFolder.parentId) ? `/${updatedFolder.parentId}` : ''}`);
    } catch (error) {
      console.error('Error updating folder name:', error);

      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
      return;
    }

    try {
      const deletedFolder = await prisma.folder.delete({
        where: {
          id: req.params.id,
          userId: authReq.user.id,
        },
      });

      res.redirect(`${ROUTE.FOLDERS}${(deletedFolder.parentId) ? `/${deletedFolder.parentId}` : ''}`);
    } catch (error) {
      console.error(`Error deleting folder ${req.params.id}:`, error);

      next(error);
    }
  }

  static Update = {
    get(req: Request, res: Response) {
      res.render(RENDER.UPDATE_FOLDER, { id: req.params.id, routes: ROUTE });
    },
  };

  static folderNameValidation(req: Request, res: Response, next: NextFunction) {
    const result = safeParse(folderSchema, req.body);

    if (!result.success) {
      res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
      return;
    }
    next();
  }

  static updateFolderNameValidation(req: Request, res: Response, next: NextFunction) {
    const result = safeParse(folderSchema, req.body);

    if (!result.success) {
      res.render(RENDER.UPDATE_FOLDER, {
        id: req.params.id,
        errors: result.issues,
        routes: ROUTE,
      });
      return;
    }
    next();
  }
}

export { Folder };
