import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { getMimeType } from "@/utils/file";
import { extractAudioFromVideo } from "@/utils/media";
import { env } from "@/env";

interface Speech {
	id: string;
	speaker: string;
	speech: string;
	timestamp: string;
}

interface SpeechResponse {
	speaker: string;
	speech: string;
	timestamp: string;
}

export async function transcribeMediaFile(filePath: string): Promise<Speech[]> {
	const fileExtension = path.extname(filePath).toLowerCase();

	const audioExtensions = [".mp3", ".wav", ".flac", ".aac", ".ogg", ".m4a"];

	const videoExtensions = [
		".mp4",
		".avi",
		".mkv",
		".mov",
		".wmv",
		".flv",
		".webm",
	];

	let audioFilePath: string;

	let tempAudioFile = false;

	if (videoExtensions.includes(fileExtension)) {
		audioFilePath = await extractAudioFromVideo(filePath);
		tempAudioFile = true;
	} else if (audioExtensions.includes(fileExtension)) {
		audioFilePath = filePath;
	} else {
		throw new Error("Formato de arquivo não suportado");
	}

	try {
		const audioBuffer = fs.readFileSync(audioFilePath);

		const base64Audio = audioBuffer.toString("base64");

		const mimeType = getMimeType(audioFilePath);

		const ai = new GoogleGenAI({
			apiKey: env.GEMINI_API_KEY,
		});

		const model = "gemini-2.0-flash-exp";

		const contents = [
			{
				role: "user",
				parts: [
					{
						inlineData: {
							data: base64Audio,
							mimeType: mimeType,
						},
					},
					{
						text: `Transcreva este áudio identificando os diferentes falantes. Preste atenção especial às apresentações e identificações dos falantes durante a conversa.

INSTRUÇÕES PARA IDENTIFICAÇÃO DOS FALANTES:
- Se os falantes se apresentarem com seus nomes próprios durante a conversa (ex: "Meu nome é João", "Eu sou Maria"), use esses nomes reais ao invés de "Falante 1", "Falante 2"
- Se não for possível identificar os nomes dos falantes, use "Falante 1", "Falante 2", etc.
- Mantenha consistência: se identificar um nome, use-o em toda a transcrição

Para cada segmento de fala, retorne no formato JSON:
{
  "speeches": [
    {
      "speaker": "Nome do Falante" ou "Falante 1",
      "speech": "texto falado",
      "timestamp": "HH:MM - HH:MM"
    }
  ]
}

Retorne apenas os dados estruturados da transcrição em formato JSON válido.`,
					},
				],
			},
		];

		const response = await ai.models.generateContentStream({
			model,
			contents,
		});

		let fullResponse = "";
		for await (const chunk of response) {
			if (chunk.text) {
				fullResponse += chunk.text;
			}
		}

		const jsonMatch = fullResponse.match(/\{[\s\S]*\}/);
		if (!jsonMatch) {
			throw new Error("Não foi possível extrair JSON válido da resposta");
		}

		const parsedResult = JSON.parse(jsonMatch[0]);
		const speeches: Speech[] = parsedResult.speeches.map(
			(speech: SpeechResponse) => ({
				id: uuidv4(),
				speaker: speech.speaker,
				speech: speech.speech,
				timestamp: speech.timestamp,
			})
		);

		return speeches;
	} finally {
		if (tempAudioFile && fs.existsSync(audioFilePath)) {
			fs.unlinkSync(audioFilePath);
		}
	}
}
