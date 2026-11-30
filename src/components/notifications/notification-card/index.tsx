import { Badge, Button, Card, Flex, Stack, Text } from "@chakra-ui/react";

import type { AppNotification } from "#/models/notification";

export function notificationKindLabel(kind: AppNotification["kind"]): string {
	return kind === "reminder" ? "Recordatorio" : "Confirmación";
}

export function notificationKindPalette(
	kind: AppNotification["kind"],
): "blue" | "green" {
	return kind === "reminder" ? "blue" : "green";
}

type NotificationCardProps = {
	notification: AppNotification;
	onMarkRead: (id: number) => void;
	marking: boolean;
};

export function NotificationCard({
	notification,
	onMarkRead,
	marking,
}: NotificationCardProps) {
	const unread = notification.readAt === null;

	return (
		<Card.Root>
			<Card.Body>
				<Flex justify="space-between" align="start" gap="3" wrap="wrap">
					<Stack gap="2" flex="1" minW="240px">
						<Flex gap="2" align="center" wrap="wrap">
							<Badge colorPalette={notificationKindPalette(notification.kind)}>
								{notificationKindLabel(notification.kind)}
							</Badge>
							{unread ? <Badge colorPalette="orange">Sin leer</Badge> : null}
							<Text fontWeight="bold">{notification.title}</Text>
						</Flex>
						<Text whiteSpace="pre-line" color="fg.muted">
							{notification.body}
						</Text>
						<Text fontSize="sm" color="fg.subtle">
							Código {notification.code} · {notification.reservation.date} ·{" "}
							{notification.reservation.startTime}–
							{notification.reservation.endTime} ·{" "}
							{notification.reservation.space.name}
						</Text>
					</Stack>
					{unread ? (
						<Button
							size="sm"
							variant="outline"
							loading={marking}
							onClick={() => onMarkRead(notification.id)}
						>
							Marcar como leída
						</Button>
					) : null}
				</Flex>
			</Card.Body>
		</Card.Root>
	);
}
