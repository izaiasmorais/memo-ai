import {
	FileAudio,
	FolderOpen,
	HelpCircle,
	LayoutDashboard,
	MessageSquare,
} from "lucide-react";

export const sidebarItems = [
	{
		href: "/",
		icon: LayoutDashboard,
		label: "Dashboard",
	},
	{
		href: "/transcricao",
		icon: FileAudio,
		label: "Transcrição",
	},
	{
		href: "/chat-bot",
		icon: MessageSquare,
		label: "Chat Bot",
	},
	{
		href: "/documentos",
		icon: FolderOpen,
		label: "Documentos",
	},
	{
		href: "/ajuda-suporte",
		icon: HelpCircle,
		label: "Ajuda e Suporte",
	},
];
