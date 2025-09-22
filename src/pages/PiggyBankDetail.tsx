import {useParams} from "react-router";

export function PiggyBankDetail() {
    const {id} = useParams()
    return (
        <div>
            <h1>Piggy Bank {id} Detail Page</h1>
        </div>
    )
}