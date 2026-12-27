import { PDFTable } from "../types/pdf.types";
import { expect } from "@playwright/test";

export function validatePDFTable(actualTable: PDFTable, expectedTable: PDFTable): void {
    const tableId = expectedTable.id;

    expect(actualTable.page, `[${tableId}] page number mismatch`).toBe(expectedTable.page);
    expect(actualTable.headers, `[${tableId}] headers mismatch`).toEqual(expectedTable.headers);
    expect(actualTable.rows.length, `[${tableId}] row count mismatch`).toBe(expectedTable.rows.length);

    for (let i = 0; i < expectedTable.rows.length; i++) {
        const expectedRow = expectedTable.rows[i];
        const actualRows = actualTable.rows[i];

        for (const column of expectedTable.headers) {
            expect(actualRows[column], `[${tableId}] row ${i + 1}, column "${column}" mismatch`).toBe(expectedRow[column]);
        }
    }
}