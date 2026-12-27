import test, { expect } from "@playwright/test";
import { extractPDFTables } from "../src/utils/pdf-reader";
import path from "path";
import { PDFTable } from "../src/types/pdf.types";
import * as expectedData from "./../test-data/json/sample_medical_necessity_tables.json";
import { validatePDFTable } from "../src/utils/pdf-validator";

test("Validate pfd tables with expected JSON data", async () => {
    const pdfPath = path.resolve(process.cwd(), "test-data/pdf/sample_medical_necessity_tables.pdf");
    const actualTables: PDFTable[] = await extractPDFTables(pdfPath);
    const expectedTables: PDFTable[] = expectedData.tables;

    expect(actualTables.length, "PDF table count mismatch").toBe(expectedTables.length);
    
    for (let i = 0; i < expectedTables.length; i++) {
        validatePDFTable(actualTables[i], expectedTables[i]);
    }
});