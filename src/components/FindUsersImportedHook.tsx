import { useUserCollection } from "@/hooks/useUserCollection"
import { useEffect } from "react"

export const FindUsersImportedHook = ({ title }: { title: string }) => {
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
