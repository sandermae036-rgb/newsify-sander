import { useQuery } from "@tanstack/react-query";
import { useEffect } from 'react'

export default function Fetch({ setThisFecth, topic }) {

    const API = import.meta.env.VITE_API
    const API_key = import.meta.env.VITE_API_KEY
    const APIQuery = import.meta.env.VITE_API_query

    const { data: newsData } = useQuery({
        queryKey: ["news", topic],
        queryFn: newsFetch,
    });



    useEffect(() => {
        if (newsData) setThisFecth(newsData)
    }, [newsData, setThisFecth])



    async function newsFetch() {
        const response = await fetch(API + APIQuery + topic + API_key)

        if (!response.ok) {
            throw new Error("an error has occured please try again later")
        }

        return response.json()
    }
}
