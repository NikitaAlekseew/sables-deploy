import axios from "axios";
import { useCallback, useEffect, useState } from "react";

type Post = {
    userId: number,
    id: number,
    title: string,
    body: string
}

function DataFetcher() {
    const [query, setQuery] = useState<string>('1')
    const [data, setData] = useState<Post[]>([])

    const fetchData =  useCallback(() => {
        console.log('Запрашиваем данные')
        axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${query}`)
        .then((response) => setData(response.data))
    }, [query])

    useEffect(() => {
        fetchData()
    }, [fetchData])


    return (
        <>
        <input type="text" name="" id="" onChange={(e) => setQuery(e.target.value)}/>
            {data.length > 0 && data.map((post) => 
            <div key={post.id}>
                <h3>{post.title}</h3>
                <h4>{post.body}</h4>
            </div>
        )}
        </>
    );
}

export default DataFetcher;
