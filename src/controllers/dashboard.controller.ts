import { type Request, type Response } from 'express';
import { RENDER, type AuthenticatedRequest } from '../models';
import { ROUTE } from '../models/routes';
import { prisma } from '../db/prismaPool';

class Dashboard {
  static async get(req: Request, res: Response) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
      return;
    }

    const folders = await prisma.folder.findMany({
      where: {
        userId: authReq.user.id,
        parentId: null,
      },
    });

    res.render(
      RENDER.DASHBOARD,
      { folders, routes: ROUTE },
    );
  }
}

export { Dashboard };
