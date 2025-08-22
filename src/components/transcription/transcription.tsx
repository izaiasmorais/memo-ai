import { AIInsights } from "./transcription-tab/ai-insights";
import { TranscriptSection } from "./transcription-tab/transcription-section";

export function TranscriptionTab() {
	return (
		<div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
			<div className="lg:col-span-2">
				<TranscriptSection />
			</div>

			<div className="lg:col-span-1">
				<AIInsights />
			</div>
		</div>
	);
}
