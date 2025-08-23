import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { getMimeType } from "@/utils/file";
import { extractAudioFromVideo } from "@/utils/media";
import { env } from "@/env";

export async function resumeMediaFile(filePath: string): Promise<string> {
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
						text: `Analise este áudio e crie um resumo completo e detalhado do conteúdo. O resumo deve incluir:

1. **Tema principal** da conversa/apresentação
2. **Pontos principais** discutidos
3. **Decisões tomadas** (se houver)
4. **Ações definidas** ou próximos passos
5. **Participantes** identificados e suas contribuições principais
6. **Conclusões** importantes

Formate o resumo de forma clara e organizada, usando tópicos e subtópicos quando necessário. Seja objetivo mas completo, capturando todas as informações relevantes do áudio.

Retorne apenas o resumo estruturado em texto.

O texto retornado deve estar em formato markdown, seguindo as regras principalmente de quebra de linha, pois eu usarei o react-markdown para exibir o texto na tela`,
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

		return fullResponse.trim();
	} finally {
		if (tempAudioFile && fs.existsSync(audioFilePath)) {
			fs.unlinkSync(audioFilePath);
		}
	}
}
