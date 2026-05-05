-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Book" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "source" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "authorName" TEXT,
    "coverUrl" TEXT,
    "firstPublishYear" INTEGER,
    "pageCount" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "description" TEXT
);
INSERT INTO "new_Book" (
    "id",
    "source",
    "sourceId",
    "title",
    "authorName",
    "coverUrl",
    "firstPublishYear",
    "pageCount",
    "createdAt",
    "updatedAt",
    "description"
)
SELECT
    "id",
    'OPEN_LIBRARY' AS "source",
    "openLibraryId" AS "sourceId",
    "title",
    "authorName",
    "coverUrl",
    "firstPublishYear",
    "pageCount",
    "createdAt",
    "updatedAt",
    "description"
FROM "Book";
DROP TABLE "Book";
ALTER TABLE "new_Book" RENAME TO "Book";
CREATE UNIQUE INDEX "Book_source_sourceId_key" ON "Book"("source", "sourceId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
