import { Skeleton } from "@/components/ui/skeleton";

export function TranscriptionSkeleton() {
	const skeletonItems = [
		{ id: "sk-1", width: 85, thirdLineWidth: 65, hasThirdLine: true },
		{ id: "sk-2", width: 92, thirdLineWidth: 58, hasThirdLine: false },
		{ id: "sk-3", width: 78, thirdLineWidth: 72, hasThirdLine: true },
		{ id: "sk-4", width: 88, thirdLineWidth: 63, hasThirdLine: true },
		{ id: "sk-5", width: 95, thirdLineWidth: 69, hasThirdLine: false },
		{ id: "sk-6", width: 82, thirdLineWidth: 55, hasThirdLine: true },
		{ id: "sk-7", width: 90, thirdLineWidth: 61, hasThirdLine: false },
		{ id: "sk-8", width: 87, thirdLineWidth: 67, hasThirdLine: true },
	];

	return (
		<div className="space-y-4">
			<h2 className="text-lg font-semibold">Transcrição</h2>

			<div className="space-y-4">
				{skeletonItems.map((item) => (
					<div key={item.id} className="flex space-x-3">
						<div className="flex-shrink-0 w-24 pt-1">
							<Skeleton className="h-3 w-16" />
						</div>

						<div className="flex-1 space-y-2">
							<div className="flex items-center space-x-2">
								<Skeleton className="h-4 w-20" />
							</div>

							<div className="space-y-1">
								<Skeleton className="h-4 w-full" />

								<Skeleton
									className="h-4"
									style={{
										width: `${item.width}%`,
									}}
								/>
								
								{item.hasThirdLine && (
									<Skeleton
										className="h-4"
										style={{
											width: `${item.thirdLineWidth}%`,
										}}
									/>
								)}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
