import Button from "../components/Button";
import Greeting from "../components/Greeting";
import { useState, useEffect } from "react"
import { getYourSearchResults, searchYourApi } from "../services/api";

function Home() {
    const [searchName, setSearchName] = useState("");

    const [usernames, setUsernames] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSearchResults = async () => {
            try {
                const searchResults = await getYourSearchResults()
                setUsernames(searchResults)
            } catch (err) {
                console.log(err);
                setError("There was an error and we failed to load from API...(AKA There is no API linked we are searching through. Change placeholders.)")
            } finally {
                setLoading(false)
            }
        }

        loadSearchResults()
    }, [])

    const names = [
        {id:1, username:"Brian"},
        {id:2, username:"Kyleigh"},
        {id:3, username:"Mocha"},
        {id:4, username:"Cocoa"},
        {id:5, username:"Pat"},
        {id:6, username:"Jeff"},
        {id:7, username:"Carin"},
        {id:8, username:"Hazel"},
    ]

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchName.trim()) return
        if (loading) return

        setLoading(true)
        try {
            const searchResults = await searchNames(searchUsername)
        } catch (err) {
            setError("failed to search API. No API linked.")
        } finally {
            setLoading(false)
        }

        setSearchName("")
    }

    return (
        <div>
            <form onSubmit={handleSearch}>
                <input
                type="text"
                placeholder="Search for User..."
                value={searchName}
                onChange = {(e) => setSearchName(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {error && <div>{error}</div>}

            {loading ? (<div>Loading...</div>) : (
                <div>My display stuff from the API.</div>
            )}

            <div>
                {names.map((name) => (
                    name.username.toLowerCase().includes(searchName) &&
                    <div>
                        <Greeting 
                            key={name.id}
                            display={{greeting: `Using "Home" component to display username: ${name.username}`}}
                        />
                        <Button 
                            btnText={`${name.username}'s profile`}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home