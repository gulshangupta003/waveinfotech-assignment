import test, { expect } from "@playwright/test";
import { extractPDFTables, getPDFPageCount } from "../src/utils/pdf-reader";
import path from "path";
import { PDFTable } from "../src/types/pdf.types";
import * as expectedData from "./../test-data/json/sample_medical_necessity_tables.json";
import * as testdata from "../test-data/json/testdata.json";
import { validatePDFTable } from "../src/utils/pdf-validator";
import * as allure from "allure-js-commons";

test.describe("PDF Table Validation", () => {
    let actualTables: PDFTable[];
    let pdfPath: string;
    const pdfFileName: string = testdata.pdfFileName;

    test.beforeAll(async () => {
        pdfPath = path.resolve(process.cwd(), `test-data/pdf/${pdfFileName}`);

        await allure.step(`Extracting tables from PDF file: ${pdfFileName}`, async () => {
            actualTables = await extractPDFTables(pdfPath);
        });
    });

    expectedData.tables.forEach((expectedTable, index) => {
        test(`Validate table id: ${expectedTable.id}`, async () => {
            await allure.description(`Validate page number, headers and rows are correct in table id: ${expectedTable.id}`);
            const actualTable = actualTables[index];

            await allure.step(`Verify table id: ${expectedTable.id} exists in the PDF`, async () => {
                expect(actualTable, `Table ${expectedTable.id} not found in PDF`).toBeDefined();
            });

            await allure.step(`Compare ${expectedTable.id} data with the expected data`, async () => {
                await validatePDFTable(actualTable, expectedTable);
            });
        });
    });

    test("Validate number of tables available in the PDF", async () => {
        await allure.description("Validate PDF file has expected number of tables present");

        await allure.step("Count number tables present in the PDF", async () => {
            expect(actualTables.length, "PDF table count mismatch").toBe(expectedData.tables.length);
        });
    });

    test("Validate total number of pages in PDF", async () => {
        await allure.description("Validate PDF file has expected number of pages");

        await allure.step("Get page count", async () => {
            const pageCount = await getPDFPageCount(pdfPath);

            expect(pageCount, "PDF total page count mismatch").toBe(expectedData.totalPages);
        });
    });
});