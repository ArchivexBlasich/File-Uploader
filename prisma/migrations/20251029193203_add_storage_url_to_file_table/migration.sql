/*
  Warnings:

  - Added the required column `storageUrl` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "File" ADD COLUMN     "storageUrl" TEXT NOT NULL;
