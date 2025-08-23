import { Document, Page, Text, View } from "@react-pdf/renderer";
import { createTw } from "react-pdf-tailwind";
import { ReactElement } from "react";

const tw = createTw({
	theme: {
		fontFamily: {
			default: ["Arial"],
		},
	},
});

interface RecordPDFProps {
	recordContent: string;
}

function parseMarkdownToPDF(content: string) {
	const lines = content.split("\n");
	const elements: ReactElement[] = [];
	let key = 0;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];

		// Título H1
		if (line.startsWith("# ")) {
			elements.push(
				<Text key={key++} style={tw("text-xl font-bold text-center mb-6 mt-8")}>
					{line.replace("# ", "")}
				</Text>
			);
		}
		// Título H2
		else if (line.startsWith("## ")) {
			elements.push(
				<Text key={key++} style={tw("text-lg font-bold mb-4 mt-6")}>
					{line.replace("## ", "")}
				</Text>
			);
		}
		// Linha horizontal
		else if (line.startsWith("---")) {
			elements.push(
				<View key={key++} style={tw("border-b border-gray-400 my-6 w-full")} />
			);
		}
		// Item de lista
		else if (line.startsWith("- ")) {
			elements.push(
				<View key={key++} style={tw("flex-row mb-2")}>
					<Text style={tw("mr-2")}>•</Text>
					<Text style={tw("flex-1")}>{line.replace("- ", "")}</Text>
				</View>
			);
		}
		// Texto em negrito
		else if (line.includes("**")) {
			const parts = line.split("**");
			const textElements: ReactElement[] = [];

			for (let j = 0; j < parts.length; j++) {
				if (j % 2 === 0) {
					// Texto normal
					if (parts[j]) {
						textElements.push(<Text key={`${key}-${j}`}>{parts[j]}</Text>);
					}
				} else {
					// Texto em negrito
					textElements.push(
						<Text key={`${key}-${j}`} style={tw("font-bold")}>
							{parts[j]}
						</Text>
					);
				}
			}

			if (textElements.length > 0) {
				elements.push(
					<View key={key++} style={tw("mb-3")}>
						{textElements}
					</View>
				);
			}
		}
		// Linha vazia
		else if (line.trim() === "") {
			// Pular linhas vazias
			continue;
		}
		// Texto normal
		else if (line.trim()) {
			elements.push(
				<Text key={key++} style={tw("mb-3 leading-6")}>
					{line}
				</Text>
			);
		}
	}

	return elements;
}

export function RecordPDF({ recordContent }: RecordPDFProps) {
	const parsedContent = parseMarkdownToPDF(recordContent);

	return (
		<Document
			title="Ata da Reunião"
			author="Memo AI"
			creator="Memo AI"
			producer="EzPDF"
		>
			<Page size="A4" style={tw("p-8 font-default bg-white text-base")}>
				<View style={tw("text-black")}>{parsedContent}</View>
			</Page>
		</Document>
	);
}
