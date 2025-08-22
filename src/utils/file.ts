import path from "path";

/**
 * Retorna o MIME type baseado na extensão do arquivo
 * @param filePath Caminho do arquivo
 * @returns String com o MIME type correspondente
 */
export function getMimeType(filePath: string): string {
	const extension = path.extname(filePath).toLowerCase();

	const mimeTypes: { [key: string]: string } = {
		".mp3": "audio/mpeg",
		".wav": "audio/wav",
		".flac": "audio/flac",
		".aac": "audio/aac",
		".ogg": "audio/ogg",
		".m4a": "audio/mp4",
	};

	return mimeTypes[extension] || "audio/wav";
}
