import { TranscriptionTabs } from "@/components/transcription/tabs";
import { MeetingDetails } from "@/components/transcription/transcription-tab/meeting-details";

export default function Page() {
	return (
		<main className="container w-full h-screen min-h-0 p-6 flex flex-col gap-6">
			<MeetingDetails />

			<TranscriptionTabs />
		</main>
	);
}
