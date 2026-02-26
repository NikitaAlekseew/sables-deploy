import axios from "axios";
import { useEffect, useState } from "react";
import { PostCard } from "@/entities/post";
import type { Post } from "@/entities/post";
import { useDebounce } from "@/shared/lib";


function PostsPage() {

    const [posts, setPosts] = useState<Post[] | null>(null)
    const [inputValue, setInputValue] = useState<string>('')


    const debounceState = useDebounce(inputValue, 1000)

    

    useEffect(() => {
        const getPosts = async () => {
            const response = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts')
            setPosts(response.data)
        }
        getPosts()
    }, [])

   

    const inputHandler: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>  = (event) => {
        const value = event.target.value
        setInputValue(value)
    }

    const filteredPosts = debounceState ? posts?.filter((el) => 
        RegExp(debounceState, 'i').test(el.body)) : posts
    
    return (
        <div>
            <input type="text" onChange={inputHandler}/>
            <div>
                {filteredPosts?.map((post) => <PostCard title={post.title} body={post.body} key={post.id}/>)}
            </div>
        </div>
    );
}

export default PostsPage;
