import "./App.css"
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {PiggyBankDetail} from "./pages/PiggyBankDetail.tsx";
import {PiggyBankList} from "./pages/PiggyBankList.tsx";
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

axios.defaults.baseURL = "http://localhost:3000";
const queryClient = new QueryClient()

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path={"/piggybanks/:id"} element={<PiggyBankDetail/>}/>
                    <Route path={"/piggybanks"} element={<PiggyBankList/>}/>
                    <Route path={"/"} element={<Navigate to="/piggybanks"/>}/>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App

