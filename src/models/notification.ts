export type NotificationKind = "confirmation" | "reminder";

export type AppNotification = {
	id: number;
	kind: NotificationKind;
	title: string;
	body: string;
	code: string;
	readAt: string | null;
	scheduledFor: string | null;
	createdAt: string;
	reservation: {
		id: number;
		date: string;
		startTime: string;
		endTime: string;
		status: string;
		space: {
			id: number;
			name: string;
		};
	};
};
