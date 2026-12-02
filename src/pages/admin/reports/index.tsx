import {
	Field,
	Heading,
	Input,
	NativeSelect,
	SimpleGrid,
	Spinner,
	Stack,
	Text,
} from "@chakra-ui/react";
import {
	ReportSummaryCards,
	ReportsHeader,
	ReportTable,
} from "#/components/reports/report-views";
import { useReport } from "#/hooks/use-report";
import { useSpaces } from "#/hooks/use-spaces";
import { apiErrors } from "#/lib/api-error";
import {
	currentMonthRange,
	MAX_PERIOD_DAYS,
	periodError,
} from "#/lib/occupancy";
import type { ReportSearch } from "#/models/report";

type AdminReportsPageProps = {
	search: ReportSearch;
	onSearchChange: (next: ReportSearch) => void;
};

export function AdminReportsPage({
	search,
	onSearchChange,
}: AdminReportsPageProps) {
	const defaults = currentMonthRange();
	const from = search.from ?? defaults.from;
	const to = search.to ?? defaults.to;
	const validationError = periodError(from, to);
	const invalid = validationError;

	const spaces = useSpaces();
	const report = useReport(
		{ from, to, spaceId: search.spaceId },
		invalid === null,
	);

	return (
		<Stack gap={{ base: 5, md: 6 }} maxW="6xl">
			<ReportsHeader from={from} to={to} />

			<SimpleGrid
				columns={{ base: 1, sm: 2, lg: 3 }}
				gap="4"
				maxW={{ lg: "3xl" }}
			>
				<Field.Root>
					<Field.Label>Desde</Field.Label>
					<Input
						type="date"
						value={from}
						onChange={(event) =>
							onSearchChange({
								...search,
								from: event.target.value || undefined,
							})
						}
					/>
				</Field.Root>
				<Field.Root>
					<Field.Label>Hasta</Field.Label>
					<Input
						type="date"
						value={to}
						onChange={(event) =>
							onSearchChange({ ...search, to: event.target.value || undefined })
						}
					/>
				</Field.Root>
				<Field.Root gridColumn={{ sm: "span 2", lg: "auto" }}>
					<Field.Label>Espacio</Field.Label>
					<NativeSelect.Root>
						<NativeSelect.Field
							value={search.spaceId ?? 0}
							onChange={(event) => {
								const spaceId = Number(event.target.value);
								onSearchChange({
									...search,
									spaceId: spaceId > 0 ? spaceId : undefined,
								});
							}}
						>
							<option value={0}>Todos los espacios</option>
							{spaces.data?.map((space) => (
								<option key={space.id} value={space.id}>
									{space.name}
								</option>
							))}
						</NativeSelect.Field>
						<NativeSelect.Indicator />
					</NativeSelect.Root>
				</Field.Root>
			</SimpleGrid>

			<Text color="fg.muted" fontSize="sm" mt="-2">
				Máximo {MAX_PERIOD_DAYS} días por consulta.
			</Text>

			{invalid ? (
				<Text color="fg.error">{invalid}</Text>
			) : report.isPending ? (
				<Spinner />
			) : report.isError ? (
				<Stack gap="1">
					{apiErrors(report.error).map((message) => (
						<Text key={message} color="fg.error">
							{message}
						</Text>
					))}
				</Stack>
			) : (
				<>
					<ReportSummaryCards summary={report.data.summary} />
					<Stack gap="3">
						<Heading size="md">Reservas del periodo</Heading>
						<ReportTable reservations={report.data.reservations} />
					</Stack>
				</>
			)}
		</Stack>
	);
}
