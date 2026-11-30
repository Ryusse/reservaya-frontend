import type { LucideIcon } from "lucide-react";
import {
	Bell,
	Building2,
	Calendar,
	CalendarDays,
	ChartColumn,
	FileChartColumn,
	House,
} from "lucide-react";

import { Role } from "#/models/role";

export type NavItem = {
	label: string;
	to: string;
	icon: LucideIcon;
	roles: Role[];
};

export const navItems: NavItem[] = [
	{ label: "Inicio", to: "/", icon: House, roles: [Role.User] },
	{ label: "Reservar", to: "/spaces", icon: Calendar, roles: [Role.User] },
	{
		label: "Mis reservas",
		to: "/reservations",
		icon: CalendarDays,
		roles: [Role.User],
	},
	{
		label: "Notificaciones",
		to: "/notifications",
		icon: Bell,
		roles: [Role.User],
	},
	{ label: "Espacios", to: "/admin", icon: Building2, roles: [Role.Admin] },
	{
		label: "Ocupación",
		to: "/occupancy",
		icon: ChartColumn,
		roles: [Role.Admin],
	},
	{
		label: "Reportes",
		to: "/reports",
		icon: FileChartColumn,
		roles: [Role.Admin],
	},
];

export function navItemsForRole(role: Role | null): NavItem[] {
	if (!role) return [];
	return navItems.filter((item) => item.roles.includes(role));
}
