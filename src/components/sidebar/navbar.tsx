"use client";

import { sidebarItems } from "@/constants/sidebar-items";
import { NavbarItem } from "./navbar-item";

export function Navbar() {
	return (
		<nav className="flex flex-col gap-1">
			{sidebarItems.map((item) => (
				<NavbarItem
					key={item.href}
					href={item.href}
					icon={item.icon}
					label={item.label}
				/>
			))}
		</nav>
	);
}
