import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/sidebar/sidebar";

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className="h-screen overflow-hidden">
			<div className="fixed left-0 top-0 h-full w-[272px] z-40">
				<Sidebar />
			</div>

			<Header />

			<main className="ml-[272px] mt-16 h-[calc(100vh-4rem)] overflow-auto">
				{children}
			</main>
		</div>
	);
}
