import { Skeleton } from "@/components/ui/skeleton";

export function RecordSkeleton() {
	const skeletonSections = [
		{ id: "header", lines: 3 },
		{ id: "participants", lines: 4 },
		{ id: "agenda", lines: 5 },
		{ id: "decisions", lines: 6 },
		{ id: "actions", lines: 4 },
	];

	return (
		<div className="space-y-6">
			<h2 className="text-lg font-semibold">Ata da Reunião</h2>

			{skeletonSections.map((section) => (
				<div key={section.id} className="space-y-3">
					<Skeleton className="h-5 w-48" />
					<div className="space-y-2">
						{Array.from({ length: section.lines }, (_, i) => (
							<Skeleton
								key={`${section.id}-${i}`}
								className="h-4"
								style={{
									width: `${85 + Math.random() * 15}%`,
								}}
							/>
						))}
					</div>
				</div>
			))}
		</div>
	);
}
