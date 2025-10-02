import {usePiggyBanks} from "../hooks/usePiggyBanks.ts";
import {Link} from "react-router";
import {PiggyBankView} from "../components/PiggyBankView.tsx";
import {Box} from "@mui/material";
import {useState} from "react";
import {OwnerCard} from "../components/OwnerCard.tsx";

export function PiggyBankList() {
    const {isLoading, isError, piggyBanks} = usePiggyBanks();
    const [view, setView] = useState("piggyBanks"); // default to showing piggy banks

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError || !piggyBanks) return <div>Failed to load Piggy Banks</div>;

    return (
        <div>
            <div className="controls">
                <button onClick={() => setView("ownerCard")}>Owner Cards</button>
                <button onClick={() => setView("piggyBanks")}>Piggy Bank List</button>
            </div>

            {view === "ownerCard" && (
                <Box
                    display="flex"
                    justifyContent="center"
                    gap={4}
                    flexWrap="wrap"
                >
                    {piggyBanks.map((piggyBank) => (
                        <Link
                            to={`/piggybanks/${piggyBank.id}`}
                            key={piggyBank.id}
                            style={{ textDecoration: "none" }}
                        >
                            <Box
                                sx={{
                                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                    "&:hover": {
                                        transform: "scale(1.2)",
                                    },
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                }}
                            >
                                <OwnerCard owner={piggyBank.owner} />
                            </Box>
                        </Link>
                    ))}
                </Box>
            )}

            {view === "piggyBanks" && (
                <div>
                    <h1>Piggy Bank List</h1>
                    <div className="piggy-bank-list">
                        {piggyBanks.map((piggyBank) => (
                            <Link to={`/piggybanks/${piggyBank.id}`} key={piggyBank.id}>
                                <PiggyBankView
                                    piggyBank={piggyBank}
                                    onBackgroundUpdated={() => {
                                    }}
                                />
                                {/* <OwnerBadge owner={piggyBank.owner}/> */}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}