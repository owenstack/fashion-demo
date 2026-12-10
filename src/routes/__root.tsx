import { createRootRoute, Outlet } from "@tanstack/react-router";
import { BagDrawer } from "#/components/BagDrawer";
import { Footer } from "#/components/Footer";
import { Header } from "#/components/Header";
import { BagProvider } from "#/lib/bag";
import "../styles.css";

export const Route = createRootRoute({
	component: RootComponent,
});

function RootComponent() {
	return (
		<BagProvider>
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<Header />
			<main id="main" tabIndex={-1}>
				<Outlet />
			</main>
			<Footer />
			<BagDrawer />
		</BagProvider>
	);
}
