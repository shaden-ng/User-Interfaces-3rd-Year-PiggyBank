import {useAccounts} from "../hooks/useAccount.ts";
import {Link} from "react-router";
import {OwnerBadge} from "../components/OwnerBadge.tsx";

export function PiggyBankList() {
    const {isError, accounts} = useAccounts();

    if (isError || !accounts) return <div>Failed to load accounts</div>;

    return (
        <div>
            <h1>Piggy Bank List</h1>
            <div className="piggy-bank-list">
                {accounts.map((account) => (
                    <Link to={`/piggybanks/${account.id}`} key={account.id} className="piggy-bank">
                        <OwnerBadge owner={account.owner}/>
                    </Link>
                ))}
            </div>
        </div>
    );
}