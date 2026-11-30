import type { ReportResponse } from "#/adapters/report.adapter";
import { toReservationReport } from "#/adapters/report.adapter";
import { http } from "#/lib/http";
import type { ReportQuery, ReservationReport } from "#/models/report";

export const reportsService = {
	async getReport(query: ReportQuery): Promise<ReservationReport> {
		const { data } = await http.get<ReportResponse>("/reportes", {
			params: {
				from: query.from,
				to: query.to,
				space_id: query.spaceId,
			},
		});
		return toReservationReport(data);
	},
};
