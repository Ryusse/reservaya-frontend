import type { NotificationResponse } from "#/adapters/notification.adapter";
import {
	toNotification,
	toNotifications,
} from "#/adapters/notification.adapter";
import { http } from "#/lib/http";
import type { AppNotification } from "#/models/notification";

export const notificationsService = {
	async list(): Promise<AppNotification[]> {
		const { data } = await http.get<NotificationResponse[]>("/notifications");
		return toNotifications(data);
	},

	async markRead(id: number): Promise<AppNotification> {
		const { data } = await http.patch<NotificationResponse>(
			`/notifications/${id}/read`,
		);
		return toNotification(data);
	},
};
