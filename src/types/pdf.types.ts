export interface PDFTable {
    id: string;
    page: number;
    headers: string[];
    rows: Record<string, string>[];
}

export interface ExpectedPDFData {
    totalPages: number;
    tables: PDFTable[];
}