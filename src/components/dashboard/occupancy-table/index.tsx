import {
	Badge,
	Box,
	Flex,
	Progress,
	Stack,
	Table,
	Text,
} from "@chakra-ui/react";
import {
	classificationLabel,
	classificationPalette,
	formatPercent,
} from "#/lib/occupancy";
import type { OccupancySpace } from "#/models/occupancy";

type OccupancyTableProps = {
	spaces: OccupancySpace[];
};

const spaceTypeLabel = {
	private_space: "Privado",
	shared_space: "Compartido",
} as const;

type OccupancyBarProps = {
	rate: number;
};

function OccupancyBar({ rate }: OccupancyBarProps) {
	return (
		<Flex align="center" gap="3">
			<Progress.Root
				colorPalette="blue"
				value={Math.round(rate * 100)}
				size="sm"
				flex="1"
			>
				<Progress.Track>
					<Progress.Range />
				</Progress.Track>
			</Progress.Root>
			<Text fontSize="sm" minW="3ch" textAlign="end">
				{formatPercent(rate)}
			</Text>
		</Flex>
	);
}

export function OccupancyTable({ spaces }: OccupancyTableProps) {
	return (
		<>
			<Stack gap="3" hideFrom="md">
				{spaces.map((space) => (
					<Stack
						key={space.id}
						gap="2"
						borderWidth="1px"
						rounded="md"
						px="4"
						py="3"
					>
						<Text fontWeight="medium" truncate>
							{space.name}
						</Text>
						<Flex justify="space-between" align="center" gap="2" wrap="wrap">
							<Text color="fg.muted" fontSize="sm" whiteSpace="nowrap">
								{spaceTypeLabel[space.spaceType]} · {space.reservations}{" "}
								{space.reservations === 1 ? "reserva" : "reservas"}
							</Text>
							<Badge
								colorPalette={classificationPalette(space.classification)}
								flexShrink="0"
							>
								{classificationLabel(space.classification)}
							</Badge>
						</Flex>
						<OccupancyBar rate={space.occupancyRate} />
					</Stack>
				))}
			</Stack>

			<Box hideBelow="md">
				<Table.ScrollArea borderWidth="1px" rounded="md">
					<Table.Root>
						<Table.Header>
							<Table.Row>
								<Table.ColumnHeader>Espacio</Table.ColumnHeader>
								<Table.ColumnHeader>Tipo</Table.ColumnHeader>
								<Table.ColumnHeader>Reservas</Table.ColumnHeader>
								<Table.ColumnHeader>Ocupación</Table.ColumnHeader>
								<Table.ColumnHeader>Clasificación</Table.ColumnHeader>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{spaces.map((space) => (
								<Table.Row key={space.id}>
									<Table.Cell>
										<Text fontWeight="medium">{space.name}</Text>
									</Table.Cell>
									<Table.Cell>{spaceTypeLabel[space.spaceType]}</Table.Cell>
									<Table.Cell>{space.reservations}</Table.Cell>
									<Table.Cell minW="180px">
										<OccupancyBar rate={space.occupancyRate} />
									</Table.Cell>
									<Table.Cell>
										<Badge
											colorPalette={classificationPalette(space.classification)}
										>
											{classificationLabel(space.classification)}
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
