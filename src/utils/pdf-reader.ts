import { PDFParse } from "pdf-parse";
import { readFile } from "fs/promises";
import { ExpectedPDFData, PDFTable } from "../types/pdf.types";
import fs from "fs";

const clean = (s: string): string => s.replace(/\s+/g, " ").trim();

export async function extractPDFTables(pdfPath: string): Promise<PDFTable[]> {
    if (!fs.existsSync(pdfPath)) throw new Error(`PDF file not found: ${pdfPath}`);

    const buffer = await readFile(pdfPath);
    const parser = new PDFParse({ data: buffer });
    try {
        const result = await parser.getTable();
        const pdfTables: PDFTable[] = [];

        for (const page of result.pages) {
            for (const table of page.tables) {

                const [headerRow, ...dataRows] = table.map((row) => row.map(clean));

                pdfTables.push({
                    id: `table-${pdfTables.length + 1}`,
                    page: page.num,
                    headers: headerRow,
                    rows: dataRows.map((cells) =>
                        Object.fromEntries(headerRow.map((header, i) => [header, cells[i] ?? ""]))
                    ),
                });
            }
        }

        return pdfTables;
    } finally {
        await parser.destroy();
    }
}

export async function getPDFPageCount(pdfPath: string): Promise<number> {
    if (!fs.existsSync(pdfPath)) throw new Error(`PDF file not found: ${pdfPath}`);

    const buffer = await readFile(pdfPath);
    const parser = new PDFParse({ data: buffer });

    try {
        const result = await parser.getInfo();

        return result.total;
    } finally {
        await parser.destroy();
    }
}
