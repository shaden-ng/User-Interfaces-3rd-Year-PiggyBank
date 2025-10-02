import {Link, useParams} from "react-router";
import {usePiggyBank, useUpdatePiggyBank} from "../hooks/usePiggyBanks.ts";
import {PiggyBankView} from "../components/PiggyBankView.tsx";
import {DonationList} from "../components/DonationList.tsx";

export function PiggyBankDetail() {
    const {id} = useParams<{ id: string }>()
    const {piggyBank, isLoading, isError: isErrorLoading} = usePiggyBank(id!)
    const {updatePiggyBankMutation, isPending, isError: isErrorUpdating} = useUpdatePiggyBank()

    if (isLoading || isPending) {
        return <div>Operation in progress...</div>
    }

    if (isErrorLoading || isErrorUpdating || !piggyBank) {
        return <div>Error!</div>
    }

    return (
        <div>
            <Link to={"/piggybanks"} className={"controls"}>
                <button>Home</button>
            </Link>
            <div className={"piggy-bank-donation"}>
                <PiggyBankView piggyBank={piggyBank} onBackgroundUpdated={(background) => {
                    updatePiggyBankMutation({...piggyBank, background: background})
                }}/>
                <div>
                    <DonationList piggyBank={piggyBank}></DonationList>
                </div>
            </div>
        </div>
    );
}