import { type NextRequest, NextResponse } from "next/server";
import path from "path";
import { resumeMediaFile } from "@/services/resume-media";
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

		console.log("Tentando resumir arquivo:", absolutePath);

		if (!env.GEMINI_API_KEY) {
			console.error("GEMINI_API_KEY não encontrada");
			return NextResponse.json(
				{ error: "Chave da API não configurada" },
				{ status: 500 }
			);
		}

		const resume = await resumeMediaFile(absolutePath);
		console.log("Resumo concluído com sucesso");

		return NextResponse.json({ resume });
	} catch (error: unknown) {
		console.error("Erro no resumo:", error);
		return NextResponse.json(
			{
				error: "Erro interno do servidor durante o resumo",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 }
		);
	}
}
