import { Link, Outlet } from "react-router-dom"

export const posts = [
    {id:1, title: "First Post"},
    {id:2, title: "Second Post"},
    {id:3, title: "Third Post"},
]

export function Posts(){
    return(
        <div className="flex flex-col pb-10 items-center">
        <h1>Posts Page</h1>
        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                    <Link className="text-blue-500" to={post.id.toString()}>{post.title}</Link>
                </li>
            ))}
        </ul>
        <Outlet/>
        </div>
    )
}
