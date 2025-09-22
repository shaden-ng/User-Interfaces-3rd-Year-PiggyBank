import {useParams} from "react-router";
import {useAccount} from "../hooks/useAccount.ts";
import {PiggyBank} from "../components/PiggyBank.tsx";

export function PiggyBankDetail() {
    const {id} = useParams()
    const {isLoading, isError, account} = useAccount(id!)

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError || !account) {
        return <div>Error!</div>
    }

    return (
        <div>
            <PiggyBank account={account}/>
            <a href="/piggybanks" className="controls button-like">Home</a>
        </div>
    );
}