import type { ReservationStatus } from "#/models/reservation";

export type ReportSummary = {
	reservations: number;
	confirmed: number;
	cancelled: number;
	cancellationRate: number;
	occupancyRate: number;
};

export type ReportReservation = {
	id: number;
	date: string;
	startTime: string;
	endTime: string;
	status: ReservationStatus;
	seatsReserved: number;
	space: {
		id: number;
		name: string;
	};
	user: {
		id: number;
		name: string;
	};
};

export type ReservationReport = {
	from: string;
	to: string;
	days: number;
	summary: ReportSummary;
	reservations: ReportReservation[];
};

export type ReportSearch = {
	from?: string;
	to?: string;
	spaceId?: number;
};

export type ReportQuery = {
	from: string;
	to: string;
	spaceId?: number;
};
