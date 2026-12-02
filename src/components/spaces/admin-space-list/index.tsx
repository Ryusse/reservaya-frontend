import {
	Box,
	Button,
	Flex,
	SimpleGrid,
	Stack,
	Table,
	Text,
} from "@chakra-ui/react";

import type { Space } from "#/models/space";

type AdminSpaceListProps = {
	spaces: Space[];
	onEdit: (space: Space) => void;
	onDeactivate: (space: Space) => void;
};

function scheduleLabel(space: Space): string {
	return space.startTime && space.endTime
		? `${space.startTime}–${space.endTime}`
		: "—";
}

export function AdminSpaceList({
	spaces,
	onEdit,
	onDeactivate,
}: AdminSpaceListProps) {
	return (
		<>
			<SimpleGrid columns={{ base: 1, md: 2 }} gap="3" hideFrom="xl">
				{spaces.map((space) => (
					<Stack
						key={space.id}
						gap="3"
						borderWidth="1px"
						rounded="md"
						px="4"
						py="3"
						justify="space-between"
					>
						<Stack gap="0.5" minW="0">
							<Text fontWeight="medium" truncate>
								{space.name}
							</Text>
							<Text color="fg.muted" fontSize="sm" truncate>
								{space.location}
							</Text>
							<Text color="fg.muted" fontSize="sm">
								{scheduleLabel(space)} · Capacidad {space.capacity}
							</Text>
						</Stack>
						<Flex gap="2">
							<Button
								size="sm"
								variant="outline"
								flex="1"
								onClick={() => onEdit(space)}
							>
								Editar
							</Button>
							<Button
								size="sm"
								variant="outline"
								colorPalette="red"
								flex="1"
								onClick={() => onDeactivate(space)}
							>
								Dar de baja
							</Button>
						</Flex>
					</Stack>
				))}
			</SimpleGrid>

			<Box hideBelow="xl">
				<Table.ScrollArea borderWidth="1px" rounded="md">
					<Table.Root>
						<Table.Header>
							<Table.Row>
								<Table.ColumnHeader>Nombre</Table.ColumnHeader>
								<Table.ColumnHeader>Ubicación</Table.ColumnHeader>
								<Table.ColumnHeader>Capacidad</Table.ColumnHeader>
								<Table.ColumnHeader>Horario</Table.ColumnHeader>
								<Table.ColumnHeader textAlign="end">
									Acciones
								</Table.ColumnHeader>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{spaces.map((space) => (
								<Table.Row key={space.id}>
									<Table.Cell>{space.name}</Table.Cell>
									<Table.Cell>{space.location}</Table.Cell>
									<Table.Cell>{space.capacity}</Table.Cell>
									<Table.Cell whiteSpace="nowrap">
										{scheduleLabel(space)}
									</Table.Cell>
									<Table.Cell>
										<Flex gap="2" justify="end">
											<Button
												size="xs"
												variant="outline"
												onClick={() => onEdit(space)}
											>
												Editar
											</Button>
											<Button
												size="xs"
												variant="outline"
												colorPalette="red"
												onClick={() => onDeactivate(space)}
											>
												Dar de baja
											</Button>
										</Flex>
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
