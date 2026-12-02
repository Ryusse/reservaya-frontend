import {
	Badge,
	Box,
	Card,
	Flex,
	Heading,
	SimpleGrid,
	Stack,
	Table,
	Text,
} from "@chakra-ui/react";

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
		<SimpleGrid columns={{ base: 2, md: 3, xl: 5 }} gap={{ base: 3, md: 4 }}>
			{cards.map((card, index) => (
				<Card.Root
					key={card.label}
					size="sm"
					gridColumn={{
						base: index === cards.length - 1 ? "span 2" : "auto",
						md: "auto",
					}}
				>
					<Card.Body justifyContent="space-between" gap="1">
						<Text fontSize="sm" color="fg.muted" lineClamp="2">
							{card.label}
						</Text>
						<Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold">
							{card.value}
						</Text>
					</Card.Body>
				</Card.Root>
			))}
		</SimpleGrid>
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
		<>
			<Stack gap="3" hideFrom="md">
				{reservations.map((reservation) => (
					<ReportReservationCard
						key={reservation.id}
						reservation={reservation}
					/>
				))}
			</Stack>

			<Box hideBelow="md">
				<Table.ScrollArea borderWidth="1px" rounded="md">
					<Table.Root size="sm">
						<Table.Header>
							<Table.Row>
								<Table.ColumnHeader>Fecha</Table.ColumnHeader>
								<Table.ColumnHeader>Horario</Table.ColumnHeader>
								<Table.ColumnHeader>Espacio</Table.ColumnHeader>
								<Table.ColumnHeader>Usuario</Table.ColumnHeader>
								<Table.ColumnHeader textAlign="end">Cupos</Table.ColumnHeader>
								<Table.ColumnHeader>Estado</Table.ColumnHeader>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{reservations.map((reservation) => (
								<Table.Row key={reservation.id}>
									<Table.Cell whiteSpace="nowrap">
										{reservation.date}
									</Table.Cell>
									<Table.Cell whiteSpace="nowrap">
										{reservation.startTime}–{reservation.endTime}
									</Table.Cell>
									<Table.Cell>{reservation.space.name}</Table.Cell>
									<Table.Cell>{reservation.user.name}</Table.Cell>
									<Table.Cell textAlign="end">
										{reservation.seatsReserved}
									</Table.Cell>
									<Table.Cell>
										<Badge
											colorPalette={reportStatusPalette(reservation.status)}
										>
											{reportStatusLabel(reservation.status)}
										</Badge>
									</Table.Cell>
								</Table.Row>
							))}
						</Table.Body>
					</Table.Root>
				</Table.ScrollArea>
			</Box>
		</>
	);
}

type ReportReservationCardProps = {
	reservation: ReportReservation;
};

function ReportReservationCard({ reservation }: ReportReservationCardProps) {
	return (
		<Stack gap="1" borderWidth="1px" rounded="md" px="4" py="3">
			<Flex justify="space-between" align="start" gap="3">
				<Text fontWeight="medium" minW="0" truncate>
					{reservation.space.name}
				</Text>
				<Badge
					colorPalette={reportStatusPalette(reservation.status)}
					flexShrink="0"
				>
					{reportStatusLabel(reservation.status)}
				</Badge>
			</Flex>
			<Text color="fg.muted" fontSize="sm">
				{reservation.date} · {reservation.startTime}–{reservation.endTime}
			</Text>
			<Text color="fg.muted" fontSize="sm">
				{reservation.user.name} · {reservation.seatsReserved}{" "}
				{reservation.seatsReserved === 1 ? "cupo" : "cupos"}
			</Text>
		</Stack>
	);
}

type ReportsHeaderProps = {
	from: string;
	to: string;
};

export function ReportsHeader({ from, to }: ReportsHeaderProps) {
	return (
		<Flex
			direction={{ base: "column", md: "row" }}
			justify="space-between"
			align={{ base: "start", md: "baseline" }}
			gap={{ base: 1, md: 4 }}
		>
			<Heading size="2xl">Reportes</Heading>
			<Text color="fg.muted" fontSize={{ base: "sm", md: "md" }}>
				Periodo: {from} — {to}
			</Text>
		</Flex>
	);
}
