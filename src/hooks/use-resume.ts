import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

export interface ResumeResponse {
	resume: string;
}

export interface ResumeRequest {
	filePath: string;
}

async function fetchResume(filePath: string): Promise<ResumeResponse> {
	const response = await fetch("/api/resume", {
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

	if (!result.resume) {
		throw new Error(
			"Formato de resposta da API inválido: 'resume' não encontrado"
		);
	}

	return result;
}

interface UseResumeOptions {
	enabled?: boolean;
	staleTime?: number;
	refetchOnWindowFocus?: boolean;
}

export function useResume(filePath: string, options?: UseResumeOptions) {
	return useQuery({
		queryKey: ["resume", filePath],
		queryFn: () => fetchResume(filePath),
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

export function useReresume() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (filePath: string) => fetchResume(filePath),
		onSuccess: (data, filePath) => {
			queryClient.setQueryData(["resume", filePath], data);
		},
		onError: (error, filePath) => {
			console.error("Erro no re-resumo:", error);
			queryClient.invalidateQueries({ queryKey: ["resume", filePath] });
		},
	});
}

export function useResumeWithRetry(
	filePath: string,
	options?: UseResumeOptions
) {
	const resumeQuery = useResume(filePath, options);
	const reresumeMutation = useReresume();

	return {
		...resumeQuery,
		reresume: (customFilePath?: string) =>
			reresumeMutation.mutate(customFilePath || filePath),
		isResuming: reresumeMutation.isPending,
		resumeError: reresumeMutation.error,
	};
}
