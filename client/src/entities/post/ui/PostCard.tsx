import type { JSX } from "react";


function PostCard({ title, body }: { title: string, body: string}): JSX.Element {
    return (
        <div>
            <h1>{title}</h1>
            <h4>{body}</h4>
        </div>
    );
}

export default PostCard;
