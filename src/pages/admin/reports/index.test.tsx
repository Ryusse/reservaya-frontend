import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Provider } from "#/components/ui/provider";
import type { ReportSearch, ReservationReport } from "#/models/report";
import type { Space } from "#/models/space";
import { reportsService } from "#/services/reports.service";
import { spacesService } from "#/services/spaces.service";
import { AdminReportsPage } from "./index";

vi.mock("#/services/reports.service", () => ({
	reportsService: { getReport: vi.fn() },
}));

vi.mock("#/services/spaces.service", () => ({
	spacesService: { list: vi.fn() },
}));

const cabina: Space = {
	id: 4,
	name: "Cabina Individual 2",
	capacity: 1,
	location: "Piso 1",
	startTime: "07:00",
	endTime: "21:00",
	status: "active",
	spaceType: "private_space",
};

const report: ReservationReport = {
	from: "2026-11-03",
	to: "2026-11-03",
	days: 1,
	summary: {
		reservations: 2,
		confirmed: 1,
		cancelled: 1,
		cancellationRate: 0.5,
		occupancyRate: 0.1,
	},
	reservations: [
		{
			id: 1,
			date: "2026-11-03",
			startTime: "09:00",
			endTime: "10:00",
			status: "confirmed",
			seatsReserved: 1,
			space: { id: 4, name: "Cabina Individual 2" },
			user: { id: 1, name: "Ana" },
		},
		{
			id: 2,
			date: "2026-11-03",
			startTime: "11:00",
			endTime: "12:00",
			status: "cancelled",
			seatsReserved: 1,
			space: { id: 4, name: "Cabina Individual 2" },
			user: { id: 2, name: "Luis" },
		},
	],
};

const emptyReport: ReservationReport = {
	from: "2026-11-03",
	to: "2026-11-03",
	days: 1,
	summary: {
		reservations: 0,
		confirmed: 0,
		cancelled: 0,
		cancellationRate: 0,
		occupancyRate: 0,
	},
	reservations: [],
};

describe("AdminReportsPage", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.mocked(spacesService.list).mockResolvedValue([cabina]);
	});

	const renderPage = (
		search: ReportSearch = { from: "2026-11-03", to: "2026-11-03" },
		onSearchChange = vi.fn(),
	) => {
		const queryClient = new QueryClient({
			defaultOptions: { queries: { retry: false } },
		});

		return render(
			<QueryClientProvider client={queryClient}>
				<Provider>
					<AdminReportsPage search={search} onSearchChange={onSearchChange} />
				</Provider>
			</QueryClientProvider>,
		);
	};

	it("renders summary metrics and the chronological list", async () => {
		vi.mocked(reportsService.getReport).mockResolvedValue(report);

		renderPage();

		expect(await screen.findByText("Reportes")).toBeInTheDocument();
		expect(await screen.findByText("Reservas")).toBeInTheDocument();
		expect(await screen.findByText("2")).toBeInTheDocument();
		expect(await screen.findByText("50 %")).toBeInTheDocument();
		expect(await screen.findByText("Ana")).toBeInTheDocument();
		expect(await screen.findByText("Luis")).toBeInTheDocument();
		expect(await screen.findAllByText("Cancelada")).toHaveLength(2);
		expect(screen.getByText("Luis · 1 cupo")).toBeInTheDocument();
		expect(reportsService.getReport).toHaveBeenCalledWith({
			from: "2026-11-03",
			to: "2026-11-03",
			spaceId: undefined,
		});
	});

	it("shows an empty message when the period has no data", async () => {
		vi.mocked(reportsService.getReport).mockResolvedValue(emptyReport);

		renderPage();

		expect(
			await screen.findByText("No hay reservas en el periodo seleccionado."),
		).toBeInTheDocument();
		expect(reportsService.getReport).toHaveBeenCalled();
		const zeroCards = await screen.findAllByText("0");
		expect(zeroCards.length).toBeGreaterThan(0);
	});

	it("validates the period before calling the API", async () => {
		renderPage({ from: "2026-11-10", to: "2026-11-01" });

		expect(
			await screen.findByText(
				"La fecha inicial no puede ser posterior a la final",
			),
		).toBeInTheDocument();
		expect(reportsService.getReport).not.toHaveBeenCalled();
	});

	it("passes the selected space to the service", async () => {
		vi.mocked(reportsService.getReport).mockResolvedValue(report);

		renderPage({ from: "2026-11-03", to: "2026-11-03", spaceId: 4 });

		await waitFor(() =>
			expect(reportsService.getReport).toHaveBeenCalledWith({
				from: "2026-11-03",
				to: "2026-11-03",
				spaceId: 4,
			}),
		);
	});

	it("updates the period when the user changes a date", async () => {
		vi.mocked(reportsService.getReport).mockResolvedValue(report);
		const onSearchChange = vi.fn();

		renderPage({ from: "2026-11-03", to: "2026-11-03" }, onSearchChange);

		const desde = screen.getByLabelText("Desde");
		fireEvent.change(desde, { target: { value: "2026-11-05" } });

		expect(onSearchChange).toHaveBeenCalledWith({
			from: "2026-11-05",
			to: "2026-11-03",
		});
	});
});
