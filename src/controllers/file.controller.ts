import { type NextFunction, type Request, type Response } from 'express';
import { unlink, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { supabase } from '../configs/supabase';
import { RENDER, ROUTE, type AuthenticatedRequest } from '../models';
import { prisma } from '../db/prismaPool';
import { formatTimestamp } from '../utils/formatDate';

const BUCKET_NAME = 'file_uploader';
class File {
  static async get(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;

    if (!authReq.user) {
      res.redirect(ROUTE.LOG_IN);
    }

    try {
      const file = await prisma.file.findUnique({
        where: {
          id: req.params.id,
          userId: authReq.user?.id,
        },
      });

      res.render(RENDER.FILES, {
        routes: ROUTE,
        file,
        formatTimestamp,
      });
    } catch (error) {
      console.error('Error creating the file:', error);

      next(error);
    }
  }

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
        const fileContent = readFileSync(req.file!.path);

        const fileExt = extname(req.file!.originalname);
        const uniqueStorageName = `${randomUUID()}${fileExt}`;

        const { data, error } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(uniqueStorageName, fileContent, {
            contentType: req.file!.mimetype,
            upsert: false,
          });

        if (error) {
          console.error(error);
        }

        const expiresIn = 60 * 60 * 24 * 365;
        const { data: signedUrlData, error: signedUrlError } = await supabase.storage
          .from(BUCKET_NAME)
          .createSignedUrl(uniqueStorageName, expiresIn);

        if (signedUrlError) {
          console.error(signedUrlError);
        }

        const _newFile = await prisma.file.create({
          data: {
            name: req.file.originalname,
            mimeType: req.file.mimetype,
            sizeBytes: req.file.size,
            folderId: req.body.currentFolder || null,
            userId: authReq.user.id,
            storageUrl: signedUrlData!.signedUrl,
            storage_key: uniqueStorageName,
          },
        });

        unlink(req.file.path, (err) => {
          if (err) {
            console.error('Error deleting file:', err);
            throw err;
          }
        });
        res.redirect(`${ROUTE.FOLDERS}${(req.body.currentFolder) ? `/${req.body.currentFolder}` : ''}`);
      } catch (error) {
        console.error('Error creating the file:', error);

        next(error);
      }
    },
  };
}

export { File };
