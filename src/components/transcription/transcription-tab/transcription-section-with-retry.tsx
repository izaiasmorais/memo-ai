import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranscriptionWithRetry } from "@/hooks/use-transcription";
import { TranscriptionSkeleton } from "./transcription-skeleton";

/**
 * Versão alternativa do TranscriptSection com funcionalidade de retry manual
 * Esta é uma demonstração de como usar o hook mais avançado
 */
export function TranscriptSectionWithRetry() {
	const filePath = "src/audios/conversa.mp3";

	const {
		data: transcriptionData,
		isLoading,
		isError,
		error,
		isSuccess,
		retranscribe,
		isRetranscribing,
	} = useTranscriptionWithRetry(filePath);

	if (isLoading) {
		return <TranscriptionSkeleton />;
	}

	if (isError) {
		return (
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Transcrição</h2>
				<div className="p-4 bg-red-50 border border-red-200 rounded-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-red-800 text-sm font-medium mb-1">
								Erro ao carregar transcrição
							</p>
							<p className="text-red-600 text-xs">
								{error?.message || "Erro desconhecido"}
							</p>
						</div>
						<Button
							variant="outline"
							size="sm"
							onClick={() => retranscribe()}
							disabled={isRetranscribing}
							className="ml-3"
						>
							{isRetranscribing ? (
								<RefreshCw className="h-4 w-4 animate-spin" />
							) : (
								<RefreshCw className="h-4 w-4" />
							)}
							<span className="ml-2">
								{isRetranscribing ? "Tentando..." : "Tentar Novamente"}
							</span>
						</Button>
					</div>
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
					<div className="flex items-center justify-between">
						<p className="text-gray-600 text-sm">
							Nenhuma transcrição encontrada.
						</p>
						<Button
							variant="outline"
							size="sm"
							onClick={() => retranscribe()}
							disabled={isRetranscribing}
						>
							{isRetranscribing ? (
								<RefreshCw className="h-4 w-4 animate-spin" />
							) : (
								<RefreshCw className="h-4 w-4" />
							)}
							<span className="ml-2">Tentar Novamente</span>
						</Button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">Transcrição</h2>
				<Button
					variant="ghost"
					size="sm"
					onClick={() => retranscribe()}
					disabled={isRetranscribing}
					className="text-muted-foreground hover:text-foreground"
				>
					{isRetranscribing ? (
						<RefreshCw className="h-4 w-4 animate-spin" />
					) : (
						<RefreshCw className="h-4 w-4" />
					)}
					<span className="ml-2">Atualizar</span>
				</Button>
			</div>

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
