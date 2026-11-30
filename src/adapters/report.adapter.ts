import type {
	ReportReservation,
	ReportSummary,
	ReservationReport,
} from "#/models/report";
import type { ReservationStatus } from "#/models/reservation";

export type ReportResponse = {
	from: string;
	to: string;
	days: number;
	summary: {
		reservations: number;
		confirmed: number;
		cancelled: number;
		cancellation_rate: number;
		occupancy_rate: number;
	};
	reservations: {
		id: number;
		date: string;
		start_time: string;
		end_time: string;
		status: string;
		seats_reserved: number;
		space: { id: number; name: string };
		user: { id: number; name: string };
	}[];
};

function toStatus(value: string): ReservationStatus {
	return value === "cancelled" ? "cancelled" : "confirmed";
}

function toSummary(data: ReportResponse["summary"]): ReportSummary {
	return {
		reservations: data.reservations,
		confirmed: data.confirmed,
		cancelled: data.cancelled,
		cancellationRate: data.cancellation_rate,
		occupancyRate: data.occupancy_rate,
	};
}

function toReservation(
	data: ReportResponse["reservations"][number],
): ReportReservation {
	return {
		id: data.id,
		date: data.date,
		startTime: data.start_time,
		endTime: data.end_time,
		status: toStatus(data.status),
		seatsReserved: data.seats_reserved,
		space: { id: data.space.id, name: data.space.name },
		user: { id: data.user.id, name: data.user.name },
	};
}

export function toReservationReport(data: ReportResponse): ReservationReport {
	return {
		from: data.from,
		to: data.to,
		days: data.days,
		summary: toSummary(data.summary),
		reservations: data.reservations.map(toReservation),
	};
}
