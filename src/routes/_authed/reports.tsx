import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useSession } from "#/hooks/use-session";
import { parseReportSearch } from "#/lib/reports";
import { Role } from "#/models/role";
import { AdminReportsPage } from "#/pages/admin/reports";
import { useSessionStore } from "#/stores/session.store";

export const Route = createFileRoute("/_authed/reports")({
	validateSearch: parseReportSearch,
	component: ReportsRoute,
});

function ReportsRoute() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	const status = useSessionStore((s) => s.status);
	const { role } = useSession();

	if (status === "loading") {
		return null;
	}

	if (role !== Role.Admin) {
		return <Navigate to="/" />;
	}

	return (
		<AdminReportsPage
			search={search}
			onSearchChange={(next) => navigate({ search: next })}
		/>
	);
}
