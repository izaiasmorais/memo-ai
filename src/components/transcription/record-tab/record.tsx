import { useResume } from "@/hooks/use-resume";
import { RecordSkeleton } from "./record-skeleton";
import { RecordSheet } from "./record-sheet";
import ReactMarkdown from "react-markdown";

function transformResumeToRecord(resumeContent: string): string {
	const currentDate = new Date().toLocaleDateString("pt-BR", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	const currentTime = new Date().toLocaleTimeString("pt-BR", {
		hour: "2-digit",
		minute: "2-digit",
	});

	return `# ATA DA REUNIÃO

**Data:** ${currentDate}

**Horário:** ${currentTime}

**Local:** Reunião Virtual

---

## RESUMO DA REUNIÃO

${resumeContent}

---

## AÇÕES E PRÓXIMOS PASSOS

Com base no conteúdo discutido, as seguintes ações foram identificadas:

- Revisar os pontos principais abordados na discussão
- Documentar as decisões tomadas durante a reunião
- Acompanhar o progresso dos tópicos tratados
- Agendar próxima reunião conforme necessário

---

**Ata elaborada automaticamente com base na transcrição da reunião.*`;
}

export function RecordTab() {
	const filePath = "src/audios/conversa.mp3";

	const {
		data: resumeData,
		isLoading,
		isError,
		error,
		isSuccess,
	} = useResume(filePath);

	if (isLoading) {
		return <RecordSkeleton />;
	}

	if (isError) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Ata da Reunião</h2>
				<div className="p-4 bg-red-50 border border-red-200 rounded-lg">
					<p className="text-red-800 text-sm">
						Erro ao carregar ata: {error?.message || "Erro desconhecido"}
					</p>
				</div>
			</div>
		);
	}

	if (isSuccess && !resumeData?.resume) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Ata da Reunião</h2>
				<div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
					<p className="text-gray-600 text-sm">Nenhuma ata encontrada.</p>
				</div>
			</div>
		);
	}

	const recordContent = transformResumeToRecord(resumeData?.resume || "");

	return (
		<div className="space-y-8">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">Ata:</h2>

				<RecordSheet recordContent={recordContent} />
			</div>

			<div className="space-y-4 w-2/3 border p-8 mx-auto">
				<div className="prose prose-sm prose-gray max-w-none">
					<ReactMarkdown
						components={{
							p: ({ node, ...props }) => <p className="mb-4" {...props} />,
							ul: ({ node, ...props }) => (
								<ul className="mb-4 ml-6" {...props} />
							),
							li: ({ node, ...props }) => (
								<li className="mb-1 list-disc" {...props} />
							),
							h1: ({ node, ...props }) => (
								<h1
									className="text-xl font-bold mb-6 mt-8 text-center border-b pb-2"
									{...props}
								/>
							),
							h2: ({ node, ...props }) => (
								<h2 className="text-lg font-semibold mb-4 mt-6" {...props} />
							),
							strong: ({ node, ...props }) => (
								<strong className="font-semibold" {...props} />
							),
							hr: ({ node, ...props }) => (
								<hr className="my-6 border-gray-300" {...props} />
							),
						}}
					>
						{recordContent}
					</ReactMarkdown>
				</div>
			</div>
		</div>
	);
}
