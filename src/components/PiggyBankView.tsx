import "./PiggyBankView.scss";
import type {PiggyBank} from "../model/PiggyBank.ts";
import {OwnerBadge} from "./OwnerBadge.tsx";
import {useEffect, useState} from "react";
import {type Background, BACKGROUNDS} from "../model/Background.ts";
import {useUpdatePiggyBank} from "../hooks/usePiggyBanks.ts";
import { useLocalStorage } from 'usehooks-ts';

interface PiggyBankProps {
    piggyBank: PiggyBank
    onBackgroundUpdated: (background: Background) => void
}

export function PiggyBankView({piggyBank}: PiggyBankProps) {
    const [showFields, setShowFields] = useLocalStorage("show-fields", true)
    // const [, setBackgroundIndex] = useState(0);
    // Track the current background index for cycling through BACKGROUNDS
    const initialIndex = BACKGROUNDS.indexOf(piggyBank.background) >= 0
        ? BACKGROUNDS.indexOf(piggyBank.background)
        : 0;

    const [backgroundIndex, setBackgroundIndex] = useState(initialIndex);

    const {updatePiggyBankMutation} = useUpdatePiggyBank();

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
    }, [setShowFields, showFields])

    /*
    change image of piggybank
     */
    const changeBackgroundIndex = (step: number) => {
        setBackgroundIndex(i => {
            const newIndex = (i + step + BACKGROUNDS.length) % BACKGROUNDS.length;
            const newBackground = BACKGROUNDS[newIndex];
            const updatedPiggyBank = {...piggyBank, background: newBackground}

            updatePiggyBankMutation(updatedPiggyBank);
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
            <OwnerBadge owner={piggyBank.owner} onclick={() => setShowFields(!showFields)}/>
            {showFields && <div className="fields">
                <div className="owner">{piggyBank.owner.name}'s Piggy Bank</div>
                <div className="balance">Balance: {piggyBank.balance}</div>
            </div>}
        </div>
    )
}