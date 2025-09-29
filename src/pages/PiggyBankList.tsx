import {usePiggyBanks} from "../hooks/usePiggyBanks.ts";
import {Link} from "react-router";
import {PiggyBankView} from "../components/PiggyBankView.tsx";

export function PiggyBankList() {
    const {isLoading, isError, piggyBanks} = usePiggyBanks();

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError || !piggyBanks) return <div>Failed to load Piggy Banks</div>;

    return (
        <div>
            <h1>Piggy Bank List</h1>
            <div className="piggy-bank-list">
                {piggyBanks.map((piggyBank) => (
                    <Link to={`/piggybanks/${piggyBank.id}`} key={piggyBank.id}>
                        <PiggyBankView piggyBank={piggyBank} onBackgroundUpdated={() => {
                        }}></PiggyBankView>
                        {/*<OwnerBadge owner={piggyBank.owner}/>*/}
                    </Link>
                ))}
            </div>
        </div>
    );
}