import { useQuery } from "@tanstack/react-query";

export default function Fetch() {
    const API = import.meta.env.VITE_API
    const API_key = import.meta.env.VITE_API_KEY
    const APIQuery = import.meta.env.VITE_API_query

    const { data: newsData } = useQuery({
        queryKey: ["news"],
        queryFn: newsFetch,
    });

    console.log(newsData);


    async function newsFetch() {
        const response = await fetch(API + APIQuery + "health" + API_key)

        if (!response.ok) {
            throw new Error("an error has occured please try again later")
        }

        return response.json()
    }
}
