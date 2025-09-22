import "./PiggyBank.scss";
import type {Account} from "../model/Account.ts";
import {OwnerBadge} from "./OwnerBadge.tsx";
import {useEffect, useState} from "react";

interface PiggyBankProps {
    account: Account
}

export function PiggyBank({account}: PiggyBankProps) {
    const [showFields, setShowFields] = useState(false)
    const backgrounds = ["piggy-bank-default", "spidey-red", "spidey-black", "car-img", "miles-morales"] as const;
    const [backgroundIndex, setBackgroundIndex] = useState(0);

    /*
    escape key makes details dissapear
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
        setBackgroundIndex(i => (i + step + backgrounds.length) % backgrounds.length);
    }
    const goPrev = () => changeBackgroundIndex(-1);
    const goNext = () => {
        changeBackgroundIndex(+1)
    };

    /*
    display piggybank and html
     */
    return (
        <div className={`piggy-bank ${backgrounds[backgroundIndex]}`}>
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