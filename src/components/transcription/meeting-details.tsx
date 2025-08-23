"use client";
import { Calendar } from "lucide-react";
import { useState } from "react";
import AudioPlayer from "./audio-player";

export function MeetingDetails() {
	const [isPlaying, setIsPlaying] = useState(false);

	return (
		<div className="space-y-6">
			<div className="space-y-3">
				<div className="flex items-center justify-between">
					<h1 className="text-xl font-semibold">Conversa</h1>
				</div>

				<div className="flex items-center space-x-6 text-sm text-muted-foreground">
					<div className="flex items-center space-x-2">
						<Calendar className="h-4 w-4" />
						<span>23 de Agosto de 2025</span>
					</div>
				</div>
			</div>

			<AudioPlayer />
		</div>
	);
}
