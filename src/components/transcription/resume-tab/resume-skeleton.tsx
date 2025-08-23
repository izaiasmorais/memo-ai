import { Skeleton } from "@/components/ui/skeleton";

export function ResumeSkeleton() {
	const skeletonLines = [
		{ id: "sk-1", width: 95 },
		{ id: "sk-2", width: 88 },
		{ id: "sk-3", width: 92 },
		{ id: "sk-4", width: 85 },
		{ id: "sk-5", width: 90 },
		{ id: "sk-6", width: 93 },
		{ id: "sk-7", width: 87 },
		{ id: "sk-8", width: 91 },
		{ id: "sk-9", width: 86 },
		{ id: "sk-10", width: 94 },
		{ id: "sk-11", width: 89 },
		{ id: "sk-12", width: 83 },
	];

	return (
		<div className="space-y-4">
			<h2 className="text-lg font-semibold">Resumo</h2>

			<div className="space-y-3">
				{skeletonLines.map((line) => (
					<Skeleton
						key={line.id}
						className="h-4"
						style={{
							width: `${line.width}%`,
						}}
					/>
				))}
			</div>
		</div>
	);
}
