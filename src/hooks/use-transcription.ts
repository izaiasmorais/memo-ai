import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface Speech {
	id: string;
	speaker: string;
	speech: string;
	timestamp: string;
}

export interface TranscriptionResponse {
	speeches: Speech[];
}

export interface TranscriptionRequest {
	filePath: string;
}

async function fetchTranscription(
	filePath: string
): Promise<TranscriptionResponse> {
	const response = await fetch("/api/transcribe", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			filePath,
		}),
	});

	if (!response.ok) {
		throw new Error(`Erro na API: ${response.status} - ${response.statusText}`);
	}

	const result = await response.json();

	if (!result.speeches || !Array.isArray(result.speeches)) {
		throw new Error(
			"Formato de resposta da API inválido: 'speeches' não encontrado ou não é um array"
		);
	}

	return result;
}

interface UseTranscriptionOptions {
	enabled?: boolean;
	staleTime?: number;
	refetchOnWindowFocus?: boolean;
}

export function useTranscription(
	filePath: string,
	options?: UseTranscriptionOptions
) {
	return useQuery({
		queryKey: ["transcription", filePath],
		queryFn: () => fetchTranscription(filePath),
		enabled: options?.enabled ?? !!filePath,
		staleTime: options?.staleTime ?? 5 * 60 * 1000,
		gcTime: 10 * 60 * 1000,
		refetchOnWindowFocus: options?.refetchOnWindowFocus ?? false,
		retry: (failureCount, error) => {
			if (error.message.includes("Formato de resposta da API inválido")) {
				return false;
			}

			return failureCount < 3;
		},
		retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
	});
}

export function useRetranscription() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (filePath: string) => fetchTranscription(filePath),
		onSuccess: (data, filePath) => {
			queryClient.setQueryData(["transcription", filePath], data);
		},
		onError: (error, filePath) => {
			console.error("Erro na re-transcrição:", error);
			queryClient.invalidateQueries({ queryKey: ["transcription", filePath] });
		},
	});
}

export function useTranscriptionWithRetry(
	filePath: string,
	options?: UseTranscriptionOptions
) {
	const transcriptionQuery = useTranscription(filePath, options);
	const retranscriptionMutation = useRetranscription();

	return {
		...transcriptionQuery,
		retranscribe: (customFilePath?: string) =>
			retranscriptionMutation.mutate(customFilePath || filePath),
		isRetranscribing: retranscriptionMutation.isPending,
		retranscriptionError: retranscriptionMutation.error,
	};
}
