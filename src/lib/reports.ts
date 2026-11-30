import { toIsoDate } from "#/lib/dates";
import type { ReportSearch } from "#/models/report";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function parseReportSearch(
	search: Record<string, unknown>,
): ReportSearch {
	const from =
		typeof search.from === "string" && ISO_DATE.test(search.from)
			? search.from
			: undefined;
	const to =
		typeof search.to === "string" && ISO_DATE.test(search.to)
			? search.to
			: undefined;
	const spaceId = Number(search.spaceId);

	return {
		from,
		to,
		spaceId: Number.isInteger(spaceId) && spaceId > 0 ? spaceId : undefined,
	};
}

export function reportStatusLabel(status: "confirmed" | "cancelled"): string {
	return status === "cancelled" ? "Cancelada" : "Confirmada";
}

export function reportStatusPalette(
	status: "confirmed" | "cancelled",
): "green" | "red" {
	return status === "cancelled" ? "red" : "green";
}

export function formatReportDate(isoDate: string): string {
	const [year, month, day] = isoDate.split("-");
	return toIsoDate(new Date(Number(year), Number(month) - 1, Number(day)));
}
