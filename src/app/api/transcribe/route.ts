import { type NextRequest, NextResponse } from "next/server";
import path from "path";
import { transcribeMediaFile } from "@/services/transcribe-media-file";
import { env } from "@/env";

export async function POST(request: NextRequest) {
	try {
		const { filePath } = await request.json();

		if (!filePath) {
			return NextResponse.json(
				{ error: "Caminho do arquivo é obrigatório" },
				{ status: 400 }
			);
		}

		const absolutePath = path.isAbsolute(filePath)
			? filePath
			: path.join(process.cwd(), filePath);

		console.log("Tentando transcrever arquivo:", absolutePath);

		if (!env.GEMINI_API_KEY) {
			console.error("GEMINI_API_KEY não encontrada");
			return NextResponse.json(
				{ error: "Chave da API não configurada" },
				{ status: 500 }
			);
		}

		const speeches = await transcribeMediaFile(absolutePath);
		console.log("Transcrição concluída com sucesso");

		return NextResponse.json({ speeches });
	} catch (error: unknown) {
		console.error("Erro na transcrição:", error);
		return NextResponse.json(
			{
				error: "Erro interno do servidor durante a transcrição",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 }
		);
	}
}
