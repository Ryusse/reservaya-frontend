import type { AppNotification, NotificationKind } from "#/models/notification";

export type NotificationResponse = {
	id: number;
	kind: string;
	title: string;
	body: string;
	code: string;
	read_at: string | null;
	scheduled_for: string | null;
	created_at: string;
	reservation: {
		id: number;
		date: string;
		start_time: string;
		end_time: string;
		status: string;
		space: { id: number; name: string };
	};
};

function toKind(value: string): NotificationKind {
	return value === "reminder" ? "reminder" : "confirmation";
}

export function toNotification(data: NotificationResponse): AppNotification {
	return {
		id: data.id,
		kind: toKind(data.kind),
		title: data.title,
		body: data.body,
		code: data.code,
		readAt: data.read_at,
		scheduledFor: data.scheduled_for,
		createdAt: data.created_at,
		reservation: {
			id: data.reservation.id,
			date: data.reservation.date,
			startTime: data.reservation.start_time,
			endTime: data.reservation.end_time,
			status: data.reservation.status,
			space: {
				id: data.reservation.space.id,
				name: data.reservation.space.name,
			},
		},
	};
}

export function toNotifications(
	data: NotificationResponse[],
): AppNotification[] {
	return data.map(toNotification);
}
