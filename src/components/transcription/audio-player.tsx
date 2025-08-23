"use client";
import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export default function AudioPlayer() {
	const audioRef = useRef<HTMLAudioElement>(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(1);

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;

		const updateTime = () => setCurrentTime(audio.currentTime);
		const updateDuration = () => setDuration(audio.duration);

		audio.addEventListener("timeupdate", updateTime);
		audio.addEventListener("loadedmetadata", updateDuration);
		audio.addEventListener("ended", () => setIsPlaying(false));

		return () => {
			audio.removeEventListener("timeupdate", updateTime);
			audio.removeEventListener("loadedmetadata", updateDuration);
			audio.removeEventListener("ended", () => setIsPlaying(false));
		};
	}, []);

	const togglePlayPause = () => {
		const audio = audioRef.current;
		if (!audio) return;

		if (isPlaying) {
			audio.pause();
		} else {
			audio.play();
		}
		setIsPlaying(!isPlaying);
	};

	const handleProgressChange = (value: number[]) => {
		const audio = audioRef.current;
		if (!audio) return;

		const newTime = (value[0] / 100) * duration;
		audio.currentTime = newTime;
		setCurrentTime(newTime);
	};

	const handleVolumeChange = (value: number[]) => {
		const audio = audioRef.current;
		if (!audio) return;

		const newVolume = value[0] / 100;
		audio.volume = newVolume;
		setVolume(newVolume);
	};

	const formatTime = (time: number) => {
		const minutes = Math.floor(time / 60);
		const seconds = Math.floor(time % 60);
		return `${minutes.toString().padStart(2, "0")}:${seconds
			.toString()
			.padStart(2, "0")}`;
	};

	const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

	return (
		<div className="w-full">
			<audio ref={audioRef} src="/audios/conversa.mp3" preload="metadata" />

			<div className="py-4">
				<div className="flex items-center gap-4">
					<div className="flex items-center gap-2">
						<Volume2 className="w-5 h-5 text-muted-foreground" />
						<div className="w-16">
							<Slider
								value={[volume * 100]}
								onValueChange={handleVolumeChange}
								max={100}
								step={1}
								className="cursor-pointer"
							/>
						</div>
					</div>

					<Button
						onClick={togglePlayPause}
						size="sm"
						variant="ghost"
						className="h-8 w-8 p-0"
					>
						{isPlaying ? (
							<Pause className="w-4 h-4" />
						) : (
							<Play className="w-4 h-4" />
						)}
					</Button>

					<span className="text-sm text-muted-foreground font-mono min-w-[40px]">
						{formatTime(currentTime)}
					</span>

					<div className="flex-1">
						<Slider
							value={[progress]}
							onValueChange={handleProgressChange}
							max={100}
							step={0.1}
							className="cursor-pointer"
						/>
					</div>

					<span className="text-sm text-muted-foreground font-mono min-w-[40px]">
						{formatTime(duration)}
					</span>
				</div>
			</div>
		</div>
	);
}
