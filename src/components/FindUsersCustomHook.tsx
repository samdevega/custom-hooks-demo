import type { User } from "@/types"
import { useCallback, useEffect, useState } from "react"

const useUserCollection = () => {
    const [filter, setFilter] = useState("")
    const [userCollection, setUserCollection] = useState<User[]>([])

    const loadUsers = useCallback(() => {
        fetch(`https://jsonplaceholder.typicode.com/users?name_like=${filter}`)
        .then(response => response.json())
        .then(data => setUserCollection(data))
    }, [filter])

    return {filter, setFilter, userCollection, loadUsers}
}

export const FindUsersCustomHook = ({ title }: { title: string }) => {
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
