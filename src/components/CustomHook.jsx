import { useState, useEffect } from "react";

function useWindowSize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        }
    }, [])

    return size;
}


 function useFetch(url){
    const [users, setUsers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        async function fetchData() {
            try {
                    const res = await fetch(url);
                    if(!res.ok) throw new Error("Response was not ok")
                    const data = await res.json();

                    {
                        setUsers(data);
                        setError(null);
                    }
            } catch(err) {
                if(isMounted) setError(err.message);
            } finally {
                if(isMounted) setLoading(false)
            }
            
        }

        fetchData();

        return () => {
            isMounted = false;
        }
    }, [url]);

    return {users, loading, error}
 }