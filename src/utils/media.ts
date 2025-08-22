import { execSync } from "child_process";
import path from "path";
import { v4 as uuidv4 } from "uuid";

/**
 * Extrai áudio de um arquivo de vídeo usando FFmpeg
 * @param videoPath Caminho para o arquivo de vídeo
 * @returns Promise que resolve com o caminho do arquivo de áudio extraído
 */
export async function extractAudioFromVideo(
	videoPath: string
): Promise<string> {
	const outputPath = path.join(path.dirname(videoPath), `${uuidv4()}.wav`);

	const command = `ffmpeg -i "${videoPath}" -vn -acodec pcm_s16le -ar 16000 -ac 1 "${outputPath}"`;

	try {
		execSync(command, { stdio: "ignore" });
		return outputPath;
	} catch (error) {
		console.error(error);
		throw new Error("Erro ao extrair áudio do vídeo");
	}
}
