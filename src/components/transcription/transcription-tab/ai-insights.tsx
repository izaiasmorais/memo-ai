import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const insights = [
	{
		title: "Sentimento da reunião",
		description: "Alto engajamento, tom colaborativo detectado",
		badge: { type: "success", content: "✓" },
	},
	{
		title: "Pontuação de produtividade",
		description: "Objetivos claros, discussões acionáveis, fala fluente",
		badge: { type: "score", content: "9.8" },
	},
	{
		title: "Ritmo da reunião",
		description: "Bom equilíbrio entre discussão e tomada de decisão",
		badge: { type: "neutral", content: "⚡" },
	},
	{
		title: "Foco no tópico",
		description: "Seguindo a agenda, tangentes mínimas",
		badge: { type: "success", content: "✓" },
	},
];

const participants = [
	{
		name: "Max",
		role: "Líder de Desenvolvimento",
		avatar: "M",
		micMuted: true,
		videoOn: true,
		speaking: false,
	},
	{
		name: "CJ",
		role: "Líder de Design",
		avatar: "CJ",
		micMuted: false,
		videoOn: true,
		speaking: true,
	},
];

export function AIInsights() {
	return (
		<div className="space-y-6">
			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Insights de IA</h2>
				<div className="space-y-3">
					{insights.map((insight) => (
						<div
							key={insight.title}
							className="flex items-start justify-between p-3 rounded-lg bg-muted/30"
						>
							<div className="space-y-1">
								<h3 className="font-medium text-sm">{insight.title}</h3>
								<p className="text-xs text-muted-foreground leading-relaxed">
									{insight.description}
								</p>
							</div>
							<Badge
								variant={
									insight.badge.type === "success" ? "default" : "secondary"
								}
								className={`ml-2 ${
									insight.badge.type === "score"
										? "bg-green-100 text-green-800 border-green-200"
										: insight.badge.type === "success"
										? "bg-green-100 text-green-800 border-green-200"
										: "bg-yellow-100 text-yellow-800 border-yellow-200"
								}`}
							>
								{insight.badge.content}
							</Badge>
						</div>
					))}
				</div>
			</div>

			<div className="space-y-4">
				<h2 className="text-lg font-semibold">Participantes</h2>

				<div className="space-y-3">
					{participants.map((participant) => (
						<div
							key={participant.name}
							className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
						>
							<div className="flex items-center space-x-3">
								<Avatar className="h-8 w-8">
									<AvatarFallback className="text-xs font-medium">
										{participant.avatar}
									</AvatarFallback>
								</Avatar>

								<div>
									<p className="font-medium text-sm">{participant.name}</p>

									<p className="text-xs text-muted-foreground">
										{participant.role}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
