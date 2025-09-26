import { useState, useEffect } from "react";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        async function fetchUsers() {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();

            setUsers(data);
        }

        fetchUsers();
    }, [])

    return (
        <ul>
            {users.map(u => (
                <li key={u.id}>{u.name}</li>
            ))}
        </ul>
    )
}

export default Users;