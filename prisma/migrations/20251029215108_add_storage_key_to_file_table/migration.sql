/*
  Warnings:

  - Added the required column `storage_key` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "File" ADD COLUMN     "storage_key" TEXT NOT NULL;
