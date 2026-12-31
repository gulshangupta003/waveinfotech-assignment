import { PDFTable } from "../types/pdf.types";
import { expect } from "@playwright/test";
import * as allure from "allure-js-commons";

export async function validatePDFTable(actualTable: PDFTable, expectedTable: PDFTable): Promise<void> {
    const tableId = expectedTable.id;

    await allure.step("Verify table is present on correct page number", async () => {
        expect(actualTable.page, `[${tableId}] page number mismatch`).toBe(expectedTable.page);
    });

    await allure.step("Verify headers are correct", async () => {
        expect(actualTable.headers, `[${tableId}] headers mismatch`).toEqual(expectedTable.headers);
    });

    await allure.step("Verify number of rows in the table", async () => {
        expect(actualTable.rows.length, `[${tableId}] row count mismatch`).toBe(expectedTable.rows.length);
    });

    await allure.step("Verify row data", async () => {
        for (let i = 0; i < expectedTable.rows.length; i++) {
            const expectedRow = expectedTable.rows[i];
            const actualRows = actualTable.rows[i];

            for (const column of expectedTable.headers) {
                expect(actualRows[column], `[${tableId}] row ${i + 1}, column "${column}" mismatch`).toBe(expectedRow[column]);
            }
        }
    });
}