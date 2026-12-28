import test, { expect } from "@playwright/test";
import { extractPDFTables, getPDFPageCount } from "../src/utils/pdf-reader";
import path from "path";
import { PDFTable } from "../src/types/pdf.types";
import * as expectedData from "./../test-data/json/sample_medical_necessity_tables.json";
import { validatePDFTable } from "../src/utils/pdf-validator";

test.describe("PDF Table Validation", () => {
    let actualTables: PDFTable[];
    let pdfPath: string;

    test.beforeAll(async () => {
        pdfPath = path.resolve(process.cwd(), "test-data/pdf/sample_medical_necessity_tables.pdf");

        actualTables = await extractPDFTables(pdfPath);
    });

    expectedData.tables.forEach((expectedTable, index) => {
        test(`Validate ${expectedTable.id} table`, async () => {
            const actualTable = actualTables[index];

            expect(actualTable, `Table ${expectedTable.id} not found in PDF`).toBeDefined();

            validatePDFTable(actualTable, expectedTable);
        });
    });

    test("Validate number of tables available in the PDF", async () => {
        expect(actualTables.length, "PDF table count mismatch").toBe(expectedData.tables.length);
    });

    test("Validate total number of pages in PDF", async () => {
        const pageCount = await getPDFPageCount(pdfPath);

        expect(pageCount, "PDF total page count mismatch").toBe(expectedData.totalPages);
    });
});