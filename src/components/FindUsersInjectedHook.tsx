import type { UseUserCollection } from "@/types"
import { useEffect } from "react"

export const FindUsersInjectedHook = ({ title, useUserCollection } : { title: string, useUserCollection: UseUserCollection }) => {
    const {filter, setFilter, userCollection, loadUsers} = useUserCollection()

    useEffect(loadUsers, [filter, loadUsers])

    return (
        <div>
            <strong>{title}</strong><br />
            <input value={filter} onChange={(event) => setFilter(event.target.value)} />
            <ul>
                {userCollection.map((user, index) => (
                    <li key={index}>{user.name}</li>
                ))}
            </ul>
        </div>
    )
}
