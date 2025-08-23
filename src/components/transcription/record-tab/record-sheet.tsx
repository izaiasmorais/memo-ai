import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { PDFPreview } from "@/components/pdf/pdf-preview";
import { RecordPDF } from "./record-pdf";

interface RecordSheetProps {
	recordContent: string;
}

export function RecordSheet({ recordContent }: RecordSheetProps) {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant="outline" className="ml-auto">
					<Eye />
					Visualizar Documento
				</Button>
			</SheetTrigger>

			<SheetContent
				className="!max-w-[800px] !w-[800px] p-4 outline-none overflow-y-scroll py-6"
				side="right"
			>
				<SheetHeader className="h-0 p-0 m-0">
					<SheetTitle></SheetTitle>
				</SheetHeader>

				<PDFPreview
					pdfName="Ata da Reunião"
					pdfPath={<RecordPDF recordContent={recordContent} />}
				/>
			</SheetContent>
		</Sheet>
	);
}
