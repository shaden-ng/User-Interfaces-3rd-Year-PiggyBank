import {useParams} from "react-router";
import {useAccount, useUpdateAccount} from "../hooks/useAccounts.ts";
import {PiggyBank} from "../components/PiggyBank.tsx";

export function PiggyBankDetail() {
    const {id} = useParams<{ id: string }>()
    const {account, isLoading, isError: isErrorLoading} = useAccount(id!)
    const {updateAccountMutation, isPending, isError: isErrorUpdating } = useUpdateAccount()

    if (isLoading || isPending) {
        return <div>Operation in progress...</div>
    }

    if (isErrorLoading || isErrorUpdating || !account) {
        return <div>Error!</div>
    }

    return (
        <div>
            <PiggyBank account={account} onBackgroundUpdated={(background) => {
                updateAccountMutation({...account, background: background})
            }}/>
            <a href="/piggybanks" className="controls button-like">Home</a>
        </div>
    );
}