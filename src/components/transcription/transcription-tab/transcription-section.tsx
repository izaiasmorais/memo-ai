import { useTranscription } from "@/hooks/use-transcription";
import { TranscriptionSkeleton } from "./transcription-skeleton";

export function TranscriptSection() {
	const filePath = "src/audios/conversa.mp3";

	const {
		data: transcriptionData,
		isLoading,
		isError,
		error,
		isSuccess,
	} = useTranscription(filePath);

	if (isLoading) {
		return <TranscriptionSkeleton />;
	}

	if (isError) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Transcrição:</h2>

				<div className="p-4 bg-red-50 border border-red-200 rounded-lg">
					<p className="text-red-800 text-sm">
						Erro ao carregar transcrição:{" "}
						{error?.message || "Erro desconhecido"}
					</p>
				</div>
			</div>
		);
	}

	if (
		isSuccess &&
		(!transcriptionData?.speeches || transcriptionData.speeches.length === 0)
	) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Transcrição</h2>
				<div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
					<p className="text-gray-600 text-sm">
						Nenhuma transcrição encontrada.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<h2 className="text-lg font-semibold">Transcrição</h2>

			<div className="space-y-4">
				{transcriptionData?.speeches.map((item) => (
					<div key={item.id} className="flex space-x-3">
						<div className="flex-shrink-0 w-24 text-xs text-muted-foreground pt-1">
							{item.timestamp}
						</div>

						<div className="flex-1 space-y-1">
							<div className="flex items-center space-x-2">
								<span className="font-semibold">{item.speaker}</span>
							</div>

							<p className="text-sm leading-relaxed whitespace-pre-line">
								{item.speech}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
