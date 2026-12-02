import { Button, Flex, Heading, Spinner, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";

import { AdminSpaceList } from "#/components/spaces/admin-space-list";
import { DeactivateSpaceDialog } from "#/components/spaces/deactivate-space-dialog";
import { SpaceFormDialog } from "#/components/spaces/space-form-dialog";
import { useSpaces } from "#/hooks/use-spaces";
import type { Space } from "#/models/space";

export function AdminSpacesPage() {
	const spaces = useSpaces();
	const [formSpace, setFormSpace] = useState<Space | null>(null);
	const [formOpen, setFormOpen] = useState(false);
	const [toDeactivate, setToDeactivate] = useState<Space | null>(null);

	const openCreate = () => {
		setFormSpace(null);
		setFormOpen(true);
	};

	const openEdit = (space: Space) => {
		setFormSpace(space);
		setFormOpen(true);
	};

	const isEmpty =
		!spaces.isPending && !spaces.isError && spaces.data.length === 0;

	return (
		<>
			<Stack gap={{ base: 5, md: 6 }} maxW="5xl">
				<Flex justify="space-between" align="center" gap="4" wrap="wrap">
					<Heading size="2xl">Espacios</Heading>
					<Button onClick={openCreate} size={{ base: "sm", md: "md" }}>
						Nuevo espacio
					</Button>
				</Flex>

				{spaces.isPending ? (
					<Spinner />
				) : spaces.isError ? (
					<Text color="fg.error">No se pudo cargar el catálogo</Text>
				) : isEmpty ? (
					<Text color="fg.muted">No hay espacios activos.</Text>
				) : (
					<AdminSpaceList
						spaces={spaces.data}
						onEdit={openEdit}
						onDeactivate={setToDeactivate}
					/>
				)}
			</Stack>

			<SpaceFormDialog
				key={formOpen ? (formSpace?.id ?? "new") : "closed"}
				space={formSpace}
				open={formOpen}
				onClose={() => setFormOpen(false)}
			/>
			<DeactivateSpaceDialog
				key={toDeactivate?.id ?? "none"}
				space={toDeactivate}
				onClose={() => setToDeactivate(null)}
			/>
		</>
	);
}
