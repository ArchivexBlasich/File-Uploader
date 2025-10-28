import { type NextFunction, type Request, type Response } from 'express';
import { safeParse } from 'valibot';
import {
  folderSchema, RENDER, ROUTE, type AuthenticatedRequest,
} from '../models';
import { prisma } from '../db/prismaPool';

class Folder {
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
        },
      });

      res.redirect(ROUTE.DASHBOARD);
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
      const _updatedFolder = await prisma.folder.update({
        where: {
          id: req.params.id,
          userId: authReq.user.id,
        },
        data: {
          name: req.body.folderName,
        },
      });
      res.redirect(ROUTE.DASHBOARD);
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
      const _deletedFolder = await prisma.folder.delete({
        where: {
          id: req.params.id,
          userId: authReq.user.id,
        },
      });

      res.redirect(ROUTE.DASHBOARD);
    } catch (error) {
      console.error(`Error deleting folder ${req.params.id}:`, error);

      next(error);
    }
  }

  static New = {
    get(req: Request, res: Response) {
      res.render(RENDER.NEW_FOLDER, { routes: ROUTE });
    },
  };

  static Update = {
    get(req: Request, res: Response) {
      res.render(RENDER.UPDATE_FOLDER, { id: req.params.id, routes: ROUTE });
    },
  };

  static folderNameValidation(req: Request, res: Response, next: NextFunction) {
    const result = safeParse(folderSchema, req.body);

    if (!result.success) {
      res.render(RENDER.NEW_FOLDER, { errors: result.issues, routes: ROUTE });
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
