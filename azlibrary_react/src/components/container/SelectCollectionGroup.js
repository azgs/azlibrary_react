import { useState, useEffect } from "react";
import azgsApi from '../container/AzgsApi';

// True only when the API says, as a number, that the group has no public
// collections. /dicts/collection_groups returns collection_count as a Postgres
// bigint, which arrives as a string ("0" is truthy), so compare numerically. A
// count that is missing, null, blank or not a number is NOT empty: hiding on
// data this page cannot interpret would silently empty the dropdown if the API
// ever stopped sending the field (it does not send it under count=false).
export function hasNoPublicCollections(group) {
    const count = group?.collection_count;
    if (typeof count !== "number" && typeof count !== "string") return false;
    if (typeof count === "string" && count.trim() === "") return false;
    const n = Number(count);
    return Number.isFinite(n) && n === 0;
}

// The groups the Collection dropdown offers, sorted by abbreviation:
//  - ADMM is offered only on the mining build (site === "ADMM"), as before;
//  - a group with no public collections is hidden, except the group the visitor
//    has selected (a link such as ?collection_group=APIX still filters, and the
//    select must not quietly fall back to "All Collections" while it does).
// Hiding is a dropdown matter only: the API still accepts any abbreviation.
export function offeredGroups(groups, selected, site) {
    return (groups || [])
        .filter(g => "ADMM" === site || g["abbrv"] !== "ADMM")
        .filter(g => g["abbrv"] === selected || !hasNoPublicCollections(g))
        .slice()
        .sort(sortByAbbreviation);
}

// Sort by the collection group's abbreviation
function sortByAbbreviation(a, b) {
    if (a["abbrv"] > b["abbrv"])
        return 1;
    else if (a["abbrv"] < b["abbrv"])
        return -1;
    return 0;
}

export default function SelectCollectionGroup({ id, className, fieldValue, onChange }) {

    // Every group the API returned. Which of them are offered is decided at
    // render time, because the selected group can change after the fetch.
    const [groups, setGroups] = useState([]);

    useEffect(() => {

        // Get all the options for Collection Groups
        const getCollectionGroupOptions = async () => {
            const res = await azgsApi.get('/dicts/collection_groups');
            setGroups(res.data.data);
        };

        getCollectionGroupOptions();

    }, []);

    const offered = offeredGroups(groups, fieldValue, process.env.REACT_APP_SITE);

    return (
        <div className="form-row">
            <label htmlFor={id}>Collection</label>
            <select className={className} id={id} name={id} onChange={onChange} value={fieldValue}>
                <option value="">--All Collections--</option>
                {
                    offered.map(group =>
                        <option key={group.id} value={group.abbrv}>{group.name}</option>
                    )
                }
            </select>
        </div>
    )
}