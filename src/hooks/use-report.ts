import { useQuery } from "@tanstack/react-query";

import type { ReportQuery } from "#/models/report";
import { reportsService } from "#/services/reports.service";

export const reportQueryKey = (query: ReportQuery) =>
	["reports", query.from, query.to, query.spaceId ?? null] as const;

export function useReport(query: ReportQuery, enabled: boolean) {
	return useQuery({
		queryKey: reportQueryKey(query),
		queryFn: () => reportsService.getReport(query),
		enabled,
	});
}
