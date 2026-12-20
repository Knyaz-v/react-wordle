import { Container } from './components/Container/container.jsx'
import {Root} from "./components/Root/root.jsx";
import {ResetButton} from "./components/ResetButton/resetButton.jsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

export default function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <Root>
                <Container />
                <ResetButton />
            </Root>
        </QueryClientProvider>
    )
}