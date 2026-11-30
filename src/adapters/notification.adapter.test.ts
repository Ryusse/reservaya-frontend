import { describe, expect, it } from "vitest";
import type { NotificationResponse } from "./notification.adapter";
import { toNotification, toNotifications } from "./notification.adapter";

const payload: NotificationResponse = {
	id: 7,
	kind: "confirmation",
	title: "Reserva confirmada",
	body: "Hola",
	code: "RES-000007",
	read_at: null,
	scheduled_for: null,
	created_at: "2026-11-30T10:00:00Z",
	reservation: {
		id: 7,
		date: "2026-12-01",
		start_time: "09:00",
		end_time: "10:00",
		status: "confirmed",
		space: { id: 1, name: "Sala A" },
	},
};

describe("notification.adapter", () => {
	it("maps snake_case API payload to the domain model", () => {
		const notification = toNotification(payload);

		expect(notification).toMatchObject({
			id: 7,
			kind: "confirmation",
			code: "RES-000007",
			readAt: null,
			reservation: {
				startTime: "09:00",
				endTime: "10:00",
				space: { name: "Sala A" },
			},
		});
	});

	it("defaults unknown kinds to confirmation and maps reminder", () => {
		expect(toNotification({ ...payload, kind: "reminder" }).kind).toBe(
			"reminder",
		);
		expect(toNotification({ ...payload, kind: "other" }).kind).toBe(
			"confirmation",
		);
	});

	it("maps a list of notifications", () => {
		const list = toNotifications([payload, { ...payload, id: 8 }]);

		expect(list.map((item) => item.id)).toEqual([7, 8]);
	});
});
