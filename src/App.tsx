import "./App.css"
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import PiggyBankDetail from "./pages/PiggyBankDetail.tsx";
import {PiggyBankList} from "./pages/PiggyBankList.tsx";
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {createTheme, ThemeProvider} from "@mui/material";
import CurrencyContextProvider from "./contexts/CurrencyContextProvider.tsx";

axios.defaults.baseURL = "http://localhost:3000";
const queryClient = new QueryClient()

const theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    }
})

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <CurrencyContextProvider>
                    <ThemeProvider theme={theme}>
                        <Routes>
                            <Route path={"/piggybanks/:id"} element={<PiggyBankDetail/>}/>
                            <Route path={"/piggybanks"} element={<PiggyBankList/>}/>
                            <Route path={"/"} element={<Navigate to="/piggybanks"/>}/>
                        </Routes>
                    </ThemeProvider>
                </CurrencyContextProvider>

            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App

