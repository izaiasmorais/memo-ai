import { useResume } from "@/hooks/use-resume";
import { ResumeSkeleton } from "./resume-skeleton";
import ReactMarkdown from "react-markdown";

export function ResumeTab() {
	const filePath = "src/audios/conversa.mp3";

	const {
		data: resumeData,
		isLoading,
		isError,
		error,
		isSuccess,
	} = useResume(filePath);

	if (isLoading) {
		return <ResumeSkeleton />;
	}

	if (isError) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Resumo</h2>
				<div className="p-4 bg-red-50 border border-red-200 rounded-lg">
					<p className="text-red-800 text-sm">
						Erro ao carregar resumo: {error?.message || "Erro desconhecido"}
					</p>
				</div>
			</div>
		);
	}

	if (isSuccess && !resumeData?.resume) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Resumo</h2>
				<div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
					<p className="text-gray-600 text-sm">Nenhum resumo encontrado.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<h2 className="text-lg font-semibold">Resumo:</h2>

			<div className="prose prose-sm prose-gray max-w-none">
				<ReactMarkdown
					components={{
						p: ({ node, ...props }) => <p className="mb-4" {...props} />,
						ul: ({ node, ...props }) => <ul className="mb-4" {...props} />,
						li: ({ node, ...props }) => <li className="mb-1" {...props} />,
						h2: ({ node, ...props }) => (
							<h2 className="text-lg font-semibold mb-4 mt-6" {...props} />
						),
						strong: ({ node, ...props }) => (
							<strong className="font-semibold" {...props} />
						),
					}}
				>
					{resumeData?.resume}
				</ReactMarkdown>
			</div>
		</div>
	);
}
