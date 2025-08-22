"use client";
import { Calendar, Pause, Play, Users, Volume2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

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
						<span>21 de Agosto de 2025</span>
					</div>

					<div className="flex items-center space-x-2">
						<Users className="h-4 w-4" />
						<span>2 Participantes</span>
					</div>
				</div>
			</div>

			<div className="flex items-center justify-between px-4 py-2 bg-muted/50 rounded-lg">
				<div className="flex items-center space-x-2 w-full">
					<Button variant="ghost" size="icon">
						<Volume2 />
					</Button>

					<Button
						variant="ghost"
						size="icon"
						onClick={() => setIsPlaying(!isPlaying)}
					>
						{isPlaying ? <Pause /> : <Play />}
					</Button>

					<div className="flex items-center space-x-2 w-full">
						<span className="text-sm text-muted-foreground">00:00</span>

						<div className="w-full h-1 bg-muted rounded-full">
							<div className="w-4 h-1 bg-primary rounded-full" />
						</div>

						<span className="text-sm text-muted-foreground">02:03</span>
					</div>
				</div>

				<div className="flex items-center space-x-4"></div>
			</div>
		</div>
	);
}
