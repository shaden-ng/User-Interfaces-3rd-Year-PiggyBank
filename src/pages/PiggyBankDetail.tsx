import {useParams} from "react-router";
import {usePiggyBank, useUpdatePiggyBank} from "../hooks/usePiggyBanks.ts";
import {PiggyBankView} from "../components/PiggyBankView.tsx";

export function PiggyBankDetail() {
    const {id} = useParams<{ id: string }>()
    const {piggyBank, isLoading, isError: isErrorLoading} = usePiggyBank(id!)
    const {updatePiggyBankMutation, isPending, isError: isErrorUpdating } = useUpdatePiggyBank()

    if (isLoading || isPending) {
        return <div>Operation in progress...</div>
    }

    if (isErrorLoading || isErrorUpdating || !piggyBank) {
        return <div>Error!</div>
    }

    return (
        <div>
            <PiggyBankView piggyBank={piggyBank} onBackgroundUpdated={(background) => {
                updatePiggyBankMutation({...piggyBank, background: background})
            }}/>
            <a href="/piggybanks" className="controls button-like">Home</a>
        </div>
    );
}