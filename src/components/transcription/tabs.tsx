"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TranscriptionTab } from "./transcription";

export function TranscriptionTabs() {
	return (
		<Tabs defaultValue="transcricao" className="w-full">
			<TabsList className="grid w-full max-w-[600px] grid-cols-4">
				<TabsTrigger value="transcricao">Transcrição</TabsTrigger>
				<TabsTrigger value="resumo">Resumo</TabsTrigger>
				<TabsTrigger value="analise">Análise</TabsTrigger>
				<TabsTrigger value="ata">Ata</TabsTrigger>
			</TabsList>

			<TabsContent value="transcricao" className="mt-6">
				<TranscriptionTab />
			</TabsContent>

			<TabsContent value="resumo" className="mt-6"></TabsContent>

			<TabsContent value="analise" className="mt-6"></TabsContent>

			<TabsContent value="ata" className="mt-6"></TabsContent>
		</Tabs>
	);
}
