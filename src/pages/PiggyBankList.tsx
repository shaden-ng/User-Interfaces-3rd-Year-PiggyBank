import {useAccounts} from "../hooks/useAccounts.ts";
import {Link} from "react-router";
import {PiggyBank} from "../components/PiggyBank.tsx";

export function PiggyBankList() {
    const {isLoading, isError, accounts} = useAccounts();

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError || !accounts) return <div>Failed to load accounts</div>;

    return (
        <div>
            <h1>Piggy Bank List</h1>
            <div className="piggy-bank-list">
                {accounts.map((account) => (
                    <Link to={`/piggybanks/${account.id}`} key={account.id}>
                        <PiggyBank account={account} onBackgroundUpdated={() => {
                        }}></PiggyBank>
                        {/*<OwnerBadge owner={account.owner}/>*/}
                    </Link>
                ))}
            </div>
        </div>
    );
}