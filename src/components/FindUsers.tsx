import type { User } from "@/types"
import { useEffect, useState } from "react"

export const FindUsers = ({ title }: { title: string }) => {
    const [filter, setFilter] = useState("")
    const [userCollection, setUserCollection] = useState<User[]>([])

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users?name_like=${filter}`)
        .then(response => response.json())
        .then(data => setUserCollection(data))
    }, [filter])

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
