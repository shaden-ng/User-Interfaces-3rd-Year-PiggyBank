import type {Owner} from "../model/Owner.ts";
import "./OwnerBadge.scss";

interface OwnerBadgeProps {
    owner: Owner
    onclick?: () => void
}

export function OwnerBadge({owner, onclick}: OwnerBadgeProps) {
    return (
        <div className="owner-badge" title={owner.name} onClick={onclick}>
            <img src={owner.image} alt={owner.name}/>
        </div>
    )
}