import "./PiggyBank.scss";
import type {Account} from "../model/Account.ts";
import {OwnerBadge} from "./OwnerBadge.tsx";
import {useEffect, useState} from "react";
import {type Background, BACKGROUNDS} from "../model/Background.ts";
import {useUpdateAccount} from "../hooks/useAccounts.ts";

interface PiggyBankProps {
    account: Account
    onBackgroundUpdated: (background: Background) => void
}

export function PiggyBank({account}: PiggyBankProps) {
    const [showFields, setShowFields] = useState(false)
    // const [, setBackgroundIndex] = useState(0);
    // Track the current background index for cycling through BACKGROUNDS
    const initialIndex = BACKGROUNDS.indexOf(account.background) >= 0
        ? BACKGROUNDS.indexOf(account.background)
        : 0;

    const [backgroundIndex, setBackgroundIndex] = useState(initialIndex);

    const {updateAccountMutation} = useUpdateAccount();

    /*
    escape key makes details disappear
     */
    useEffect(() => {
        if (!showFields) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setShowFields(false)
            }
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [showFields])

    /*
    change image of piggybank
     */
    const changeBackgroundIndex = (step: number) => {
        setBackgroundIndex(i => {
            const newIndex = (i + step + BACKGROUNDS.length) % BACKGROUNDS.length;
            const newBackground = BACKGROUNDS[newIndex];
            const updatedAccount = {...account, background: newBackground}

            updateAccountMutation(updatedAccount);
            return newIndex;
        });
    }


    const goPrev = () => changeBackgroundIndex(-1);
    const goNext = () => {
        changeBackgroundIndex(+1)
    };

    /*
    display piggybank and html
     */
    return (
        <div className={`piggy-bank ${BACKGROUNDS[backgroundIndex]}`}>
            <div className="controls">
                <button onClick={goPrev}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 24 24">
                        <path d="M15 18l-6-6 6-6"/>
                    </svg>
                </button>
                <button onClick={goNext}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 24 24">
                        <path d="M9 6l6 6-6 6"/>
                    </svg>
                </button>
            </div>
            <OwnerBadge owner={account.owner} onclick={() => setShowFields(!showFields)}/>
            {showFields && <div className="fields">
                <div className="owner">{account.owner.name}'s Piggy Bank</div>
                <div className="balance">Balance: {account.balance}</div>
            </div>}
        </div>
    )
}