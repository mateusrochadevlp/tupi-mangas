-- CreateEnum
CREATE TYPE "StatusLeitura" AS ENUM ('QUERO_LER', 'LENDO', 'CONCLUIDO', 'ABANDONADO');

-- AlterTable
ALTER TABLE "Favorite" ADD COLUMN     "lastChapter" TEXT,
ADD COLUMN     "rating" INTEGER,
ADD COLUMN     "status" "StatusLeitura" NOT NULL DEFAULT 'QUERO_LER';
