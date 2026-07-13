import Papa from 'papaparse';
import * as XLSX from 'xlsx';

import type { PreviewData } from '../types';

export const fileToBase64 = (file: File): Promise<string> => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => {
			const base64String = (reader.result as string).split(',')[1];
			resolve(base64String);
		};
		reader.onerror = (error) => reject(error);
	});
};

export function parseFilePreview(
	file: File,
	maxRows: number = 5,
): Promise<PreviewData> {
	return new Promise((resolve, reject) => {
		const name = file.name.toLowerCase();

		if (name.endsWith('.csv')) {
			Papa.parse(file, {
				header: true,
				preview: maxRows,
				skipEmptyLines: true,
				complete: (results) => {
					resolve({
						headers: results.meta.fields || [],
						rows: results.data as Record<string, unknown>[],
					});
				},
				error: (error) => {
					reject(error);
				},
			});
		} else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
			const reader = new FileReader();
			reader.onload = (e) => {
				try {
					const data = e.target?.result;
					if (data) {
						const workbook = XLSX.read(data, { type: 'binary' });
						const firstSheetName = workbook.SheetNames[0];
						const worksheet = workbook.Sheets[firstSheetName];
						const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

						if (json.length > 0) {
							const headers = (json[0] as string[]) || [];
							const rawRows = json.slice(1, maxRows + 1) as unknown[][];
							const rows = rawRows.map((rowArray) => {
								const rowObj: Record<string, unknown> = {};
								headers.forEach((header, index) => {
									rowObj[header] = rowArray[index];
								});
								return rowObj;
							});

							resolve({ headers, rows });
						} else {
							resolve({ headers: [], rows: [] });
						}
					}
				} catch (error) {
					reject(error);
				}
			};
			reader.onerror = (error) => reject(error);
			reader.readAsBinaryString(file);
		} else {
			reject(new Error('Formato no soportado'));
		}
	});
}
