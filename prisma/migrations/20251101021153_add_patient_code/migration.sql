/*
  Warnings:

  - A unique constraint covering the columns `[patientCode]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `patientCode` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "patientCode" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Patient_patientCode_key" ON "Patient"("patientCode");

-- CreateIndex
CREATE INDEX "Patient_patientCode_idx" ON "Patient"("patientCode");
