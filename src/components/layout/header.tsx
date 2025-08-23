"use client";
import { Home } from "lucide-react";
import { usePathname } from "next/navigation";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { sidebarItems } from "@/constants/sidebar-items";

export function Header() {
	const pathname = usePathname();

	const currentItem = sidebarItems.find((item) => item.href === pathname);

	return (
		<header className="fixed top-0 left-[272px] right-0 z-30 h-16 bg-background px-6 flex items-center">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/">
							<Home className="h-4 w-4" />
							<span className="sr-only">Home</span>
						</BreadcrumbLink>
					</BreadcrumbItem>

					{currentItem && pathname !== "/" && (
						<>
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbPage>{currentItem.label}</BreadcrumbPage>
							</BreadcrumbItem>
						</>
					)}
				</BreadcrumbList>
			</Breadcrumb>
		</header>
	);
}
