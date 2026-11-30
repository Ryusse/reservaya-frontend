import { Badge, Card, Flex, Heading, Table, Text } from "@chakra-ui/react";

import { formatPercent } from "#/lib/occupancy";
import { reportStatusLabel, reportStatusPalette } from "#/lib/reports";
import type { ReportReservation, ReportSummary } from "#/models/report";

type ReportSummaryCardsProps = {
	summary: ReportSummary;
};

export function ReportSummaryCards({ summary }: ReportSummaryCardsProps) {
	const cards = [
		{ label: "Reservas", value: String(summary.reservations) },
		{ label: "Confirmadas", value: String(summary.confirmed) },
		{ label: "Canceladas", value: String(summary.cancelled) },
		{
			label: "Tasa de cancelación",
			value: formatPercent(summary.cancellationRate),
		},
		{ label: "Tasa de ocupación", value: formatPercent(summary.occupancyRate) },
	];

	return (
		<Flex gap="4" wrap="wrap">
			{cards.map((card) => (
				<Card.Root key={card.label} minW="160px" flex="1">
					<Card.Body>
						<Text fontSize="sm" color="fg.muted">
							{card.label}
						</Text>
						<Text fontSize="2xl" fontWeight="bold">
							{card.value}
						</Text>
					</Card.Body>
				</Card.Root>
			))}
		</Flex>
	);
}

type ReportTableProps = {
	reservations: ReportReservation[];
};

export function ReportTable({ reservations }: ReportTableProps) {
	if (reservations.length === 0) {
		return (
			<Text color="fg.muted">No hay reservas en el periodo seleccionado.</Text>
		);
	}

	return (
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.ColumnHeader>Fecha</Table.ColumnHeader>
					<Table.ColumnHeader>Horario</Table.ColumnHeader>
					<Table.ColumnHeader>Espacio</Table.ColumnHeader>
					<Table.ColumnHeader>Usuario</Table.ColumnHeader>
					<Table.ColumnHeader>Cupos</Table.ColumnHeader>
					<Table.ColumnHeader>Estado</Table.ColumnHeader>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{reservations.map((reservation) => (
					<Table.Row key={reservation.id}>
						<Table.Cell>{reservation.date}</Table.Cell>
						<Table.Cell>
							{reservation.startTime}–{reservation.endTime}
						</Table.Cell>
						<Table.Cell>{reservation.space.name}</Table.Cell>
						<Table.Cell>{reservation.user.name}</Table.Cell>
						<Table.Cell>{reservation.seatsReserved}</Table.Cell>
						<Table.Cell>
							<Badge colorPalette={reportStatusPalette(reservation.status)}>
								{reportStatusLabel(reservation.status)}
							</Badge>
						</Table.Cell>
					</Table.Row>
				))}
			</Table.Body>
		</Table.Root>
	);
}

type ReportsHeaderProps = {
	from: string;
	to: string;
};

export function ReportsHeader({ from, to }: ReportsHeaderProps) {
	return (
		<Flex justify="space-between" align="baseline" gap="4" wrap="wrap">
			<Heading size="2xl">Reportes</Heading>
			<Text color="fg.muted">
				Periodo: {from} — {to}
			</Text>
		</Flex>
	);
}
