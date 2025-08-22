"use client";
import { useChat } from "@ai-sdk/react";
import { ArrowUp } from "lucide-react";
import Prism from "prismjs";
import { type KeyboardEvent, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "../ui/scroll-area";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-json";

export function AiChat() {
	const { messages, input, handleInputChange, handleSubmit } = useChat({});

	const formatContent = (content: string) => {
		const parts: React.ReactNode[] = [];
		let lastIndex = 0;

		// Handle code blocks
		content.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code, index) => {
			if (index > lastIndex) {
				parts.push(
					formatInlineContent(content.slice(lastIndex, index), `text-${index}`)
				);
			}

			const language = lang || "javascript";
			const highlightedCode = Prism.highlight(
				code.trim(),
				Prism.languages[language] || Prism.languages.javascript,
				language
			);

			parts.push(
				<pre key={`code-${index}`} className={`language-${language}`}>
					<code
						className={`language-${language}`}
						dangerouslySetInnerHTML={{ __html: highlightedCode }}
					/>
				</pre>
			);

			lastIndex = index + match.length;
			return match;
		});

		if (lastIndex < content.length) {
			parts.push(formatInlineContent(content.slice(lastIndex), `text-final`));
		}

		return parts;
	};

	const formatInlineContent = (content: string, keyPrefix: string) => {
		const lines = content.split("\n");

		return lines.map((line) => {
			const lineId = `${keyPrefix}-${Math.random().toString(36).substr(2, 9)}`;
			const lineParts: React.ReactNode[] = [];
			let text = line;

			// Handle inline code
			text = text.replace(/`([^`]+)`/g, (_, code) => {
				lineParts.push(
					<code
						key={`${lineId}-inline-${lineParts.length}`}
						className="inline-code"
					>
						{code}
					</code>
				);
				return `__INLINE_CODE_${lineParts.length - 1}__`;
			});

			// Handle bold text
			text = text.replace(/\*\*(.*?)\*\*/g, (_, boldContent) => {
				lineParts.push(
					<strong key={`${lineId}-bold-${lineParts.length}`}>
						{boldContent}
					</strong>
				);
				return `__BOLD_${lineParts.length - 1}__`;
			});

			// Handle italic text
			text = text.replace(/\*(.*?)\*/g, (_, italicContent) => {
				lineParts.push(
					<em key={`${lineId}-italic-${lineParts.length}`}>{italicContent}</em>
				);
				return `__ITALIC_${lineParts.length - 1}__`;
			});

			// Replace placeholders with components
			const textParts = text.split(/(__(?:INLINE_CODE|BOLD|ITALIC)_\d+__)/);
			const result = textParts.map((part) => {
				const match = part.match(/__(\w+)_(\d+)__/);
				if (match) {
					const componentIndex = parseInt(match[2]);
					return lineParts[componentIndex];
				}
				return part || null;
			});

			const lineIndex = lines.indexOf(line);
			return (
				<div key={lineId}>
					{result}
					{lineIndex < lines.length - 1 && <br />}
				</div>
			);
		});
	};

	useEffect(() => {
		Prism.highlightAll();
	});

	return (
		<div className="w-full max-w-[800px] flex flex-col h-full min-h-0 py-6">
			<ScrollArea className="flex-1 min-h-0 flex flex-col pr-4">
				{messages.map((message) => (
					<div key={message.id} className="flex gap-6 w-full mb-6">
						{message.role === "user" && (
							<Avatar className="w-10 h-10">
								<AvatarFallback>IZ</AvatarFallback>

								<AvatarImage
									src="https://github.com/izaiasmorais.png"
									alt="Avatar do Usuário"
								/>
							</Avatar>
						)}

						{message.role !== "user" && (
							<Avatar className="w-10 h-10 flex items-center justify-center bg-muted">
								<AvatarFallback>MM</AvatarFallback>

								<AvatarImage
									src="/brain.svg"
									alt="Logo do Memo AI"
									className="w-5 h-5"
								/>
							</Avatar>
						)}

						<div className="flex-1 min-w-0">
							{message.role === "user" ? (
								<p className="bg-muted px-4 py-2 rounded-lg max-w-max w-full break-words whitespace-pre-wrap overflow-x-auto">
									{message.content}
								</p>
							) : (
								<div className="py-2 leading-tighter w-full overflow-x-auto prose prose-sm max-w-none">
									{formatContent(message.content)}
								</div>
							)}
						</div>
					</div>
				))}
			</ScrollArea>

			<form
				onSubmit={handleSubmit}
				className="relative flex items-center w-full"
			>
				<Textarea
					className="min-h-12 w-full rounded-xl bg-muted/80 resize-none p-4 text-sm h-[100px]"
					placeholder="Como posso ajudar?"
					value={input}
					onChange={handleInputChange}
					onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
						if (event.key === "Enter" && !event.shiftKey) {
							event.preventDefault();
							handleSubmit(
								event as unknown as React.FormEvent<HTMLFormElement>
							);
						}
					}}
				/>

				<Button
					type="submit"
					size="icon"
					className="absolute bottom-4 right-4 "
					disabled={!input}
				>
					<ArrowUp className="h-4 w-4" />
				</Button>
			</form>
		</div>
	);
}
