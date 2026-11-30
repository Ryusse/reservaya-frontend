import { Heading, Spinner, Stack, Text } from "@chakra-ui/react";

import { NotificationCard } from "#/components/notifications/notification-card";
import {
	useMarkNotificationRead,
	useNotifications,
} from "#/hooks/use-notifications";
import { apiErrors } from "#/lib/api-error";

export function UserNotificationsPage() {
	const notifications = useNotifications();
	const markRead = useMarkNotificationRead();

	return (
		<Stack gap="6" maxW="3xl">
			<Heading size="2xl">Notificaciones</Heading>

			{notifications.isPending ? (
				<Spinner />
			) : notifications.isError ? (
				<Stack gap="1">
					{apiErrors(notifications.error).map((message) => (
						<Text key={message} color="fg.error">
							{message}
						</Text>
					))}
				</Stack>
			) : notifications.data.length === 0 ? (
				<Text color="fg.muted">Aún no tienes notificaciones de reserva.</Text>
			) : (
				<Stack gap="4">
					{notifications.data.map((notification) => (
						<NotificationCard
							key={notification.id}
							notification={notification}
							onMarkRead={(id) => markRead.mutate(id)}
							marking={
								markRead.isPending && markRead.variables === notification.id
							}
						/>
					))}
				</Stack>
			)}
		</Stack>
	);
}
