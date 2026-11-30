import { createFileRoute } from "@tanstack/react-router";

import { UserNotificationsPage } from "#/pages/user/notifications";

export const Route = createFileRoute("/_authed/notifications")({
	component: UserNotificationsPage,
});
