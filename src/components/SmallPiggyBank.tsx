import "./PiggyBank.scss";
import type {Account} from "../model/Account.ts";
import {OwnerBadge} from "./OwnerBadge.tsx";

interface PiggyBankProps {
    account: Account
}

export function SmallPiggyBank({account}: PiggyBankProps) {
    /*
    display piggybank and html
     */
    return (
        <div className={`piggy-bank`}>
            <OwnerBadge owner={account.owner}/>
        </div>
    )
}