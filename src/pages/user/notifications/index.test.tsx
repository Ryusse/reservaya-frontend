import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Provider } from "#/components/ui/provider";
import type { AppNotification } from "#/models/notification";
import { notificationsService } from "#/services/notifications.service";
import { UserNotificationsPage } from "./index";

vi.mock("#/services/notifications.service", () => ({
	notificationsService: {
		list: vi.fn(),
		markRead: vi.fn(),
	},
}));

const confirmation: AppNotification = {
	id: 1,
	kind: "confirmation",
	title: "Reserva confirmada",
	body: "Tu reserva RES-000042 fue confirmada.\nEspacio: Sala B\nFecha: 2026-12-01",
	code: "RES-000042",
	readAt: null,
	scheduledFor: null,
	createdAt: "2026-11-30T10:00:00Z",
	reservation: {
		id: 42,
		date: "2026-12-01",
		startTime: "10:00",
		endTime: "11:00",
		status: "confirmed",
		space: { id: 3, name: "Sala B" },
	},
};

const reminder: AppNotification = {
	...confirmation,
	id: 2,
	kind: "reminder",
	title: "Recordatorio de reserva",
	code: "RES-000043",
	readAt: "2026-11-30T11:00:00Z",
	reservation: {
		...confirmation.reservation,
		id: 43,
	},
};

describe("UserNotificationsPage", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	const renderPage = () => {
		const queryClient = new QueryClient({
			defaultOptions: {
				queries: { retry: false },
				mutations: { retry: false },
			},
		});

		return render(
			<QueryClientProvider client={queryClient}>
				<Provider>
					<UserNotificationsPage />
				</Provider>
			</QueryClientProvider>,
		);
	};

	it("renders confirmation and reminder notifications", async () => {
		vi.mocked(notificationsService.list).mockResolvedValue([
			confirmation,
			reminder,
		]);

		renderPage();

		expect(await screen.findByText("Notificaciones")).toBeInTheDocument();
		expect(await screen.findByText("Reserva confirmada")).toBeInTheDocument();
		expect(screen.getByText("Recordatorio de reserva")).toBeInTheDocument();
		expect(screen.getAllByText(/RES-000042/).length).toBeGreaterThan(0);
		expect(screen.getByText("Sin leer")).toBeInTheDocument();
	});

	it("shows an empty state when there are no notifications", async () => {
		vi.mocked(notificationsService.list).mockResolvedValue([]);

		renderPage();

		expect(
			await screen.findByText("Aún no tienes notificaciones de reserva."),
		).toBeInTheDocument();
	});

	it("marks an unread notification as read", async () => {
		vi.mocked(notificationsService.list).mockResolvedValue([confirmation]);
		vi.mocked(notificationsService.markRead).mockResolvedValue({
			...confirmation,
			readAt: "2026-11-30T12:00:00Z",
		});

		renderPage();

		fireEvent.click(
			await screen.findByRole("button", { name: "Marcar como leída" }),
		);

		await waitFor(() => {
			expect(notificationsService.markRead).toHaveBeenCalledWith(1);
		});
	});

	it("shows an error when the list fails", async () => {
		vi.mocked(notificationsService.list).mockRejectedValue(new Error("boom"));

		renderPage();

		expect(
			await screen.findByText("Ocurrió un error inesperado"),
		).toBeInTheDocument();
	});
});
