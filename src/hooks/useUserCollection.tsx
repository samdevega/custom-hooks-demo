import type { User } from "@/types"
import { useCallback, useState } from "react"

export const useUserCollectionMock = () => {
    const [filter, setFilter] = useState("")
    const [userCollection, setUserCollection] = useState<User[]>([])

    const loadUsers = useCallback(() => {
        setUserCollection([
            {name: 'Dave Thomas'},
            {name: 'Kent Beck'},
            {name: 'Martin Fowler'},
            {name: 'Robert C. Martin'},
            {name: 'Ron Jeffries'},
            {name: 'Tim Ottinger'},
            {name: 'Ward Cunningham'},
        ].filter(({name}) => name.toLowerCase().includes(filter)))
    }, [filter])

    return {filter, setFilter, userCollection, loadUsers}
}

export const useUserCollection = () => {
    const [filter, setFilter] = useState("")
    const [userCollection, setUserCollection] = useState<User[]>([])

    const loadUsers = useCallback(() => {
        fetch(`https://jsonplaceholder.typicode.com/users?name_like=${filter}`)
        .then(response => response.json())
        .then(data => setUserCollection(data))
    }, [filter])

    return {filter, setFilter, userCollection, loadUsers}
}
