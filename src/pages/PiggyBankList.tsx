import {useAccounts} from "../hooks/useAccount.ts";
import {Link} from "react-router";

export function PiggyBankList() {
    const { isError, accounts } = useAccounts();

    if (isError || !accounts) return <div>Failed to load accounts</div>;

    return (
        <div className="container my-4">
            <h1 className="mb-4">Piggy Bank List</h1>
            <ul className="list-group">
                {accounts.map((account) => (
                    <li key={account.id} className="list-group-item">
                        <Link
                            to={`/piggybanks/${account.id}`}
                            className="text-decoration-none d-flex justify-content-between"
                        >
                            <span>{account.owner.name} {account.balance}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}