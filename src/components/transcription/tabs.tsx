"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TranscriptionTab } from "./transcription-tab/transcription";
import { ResumeTab } from "./resume-tab/resume";
import { RecordTab } from "./record-tab/record";

export function TranscriptionTabs() {
	return (
		<Tabs defaultValue="transcricao" className="w-full">
			<TabsList className="w-full max-w-max flex">
				<TabsTrigger value="transcricao">Transcrição</TabsTrigger>

				<TabsTrigger value="resumo">Resumo</TabsTrigger>

				{/* <TabsTrigger value="analise">Análise</TabsTrigger> */}

				<TabsTrigger value="ata">Ata</TabsTrigger>
			</TabsList>

			<TabsContent value="transcricao" className="mt-6">
				<TranscriptionTab />
			</TabsContent>

			<TabsContent value="resumo" className="mt-6">
				<ResumeTab />
			</TabsContent>

			{/* <TabsContent value="analise" className="mt-6"></TabsContent> */}

			<TabsContent value="ata" className="mt-6">
				<RecordTab />
			</TabsContent>
		</Tabs>
	);
}
