import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Provider } from "#/components/ui/provider";
import type { Space } from "#/models/space";
import { AdminSpaceList } from "./index";

const sala: Space = {
	id: 9,
	name: "Sala de Juntas A",
	capacity: 8,
	location: "Edificio 1 - Piso 1",
	startTime: "08:00",
	endTime: "18:00",
	status: "active",
	spaceType: "private_space",
};

describe("AdminSpaceList", () => {
	const renderList = (onEdit = vi.fn(), onDeactivate = vi.fn()) =>
		render(
			<Provider>
				<AdminSpaceList
					spaces={[sala]}
					onEdit={onEdit}
					onDeactivate={onDeactivate}
				/>
			</Provider>,
		);

	it("renders each space as a card and as a table row", () => {
		renderList();

		expect(screen.getAllByText("Sala de Juntas A")).toHaveLength(2);
		expect(screen.getByText("08:00–18:00 · Capacidad 8")).toBeInTheDocument();
		expect(screen.getByRole("table")).toBeInTheDocument();
	});

	it("calls the actions from the card buttons", () => {
		const onEdit = vi.fn();
		const onDeactivate = vi.fn();
		renderList(onEdit, onDeactivate);

		fireEvent.click(screen.getAllByRole("button", { name: "Editar" })[0]);
		fireEvent.click(screen.getAllByRole("button", { name: "Dar de baja" })[0]);

		expect(onEdit).toHaveBeenCalledWith(sala);
		expect(onDeactivate).toHaveBeenCalledWith(sala);
	});
});
