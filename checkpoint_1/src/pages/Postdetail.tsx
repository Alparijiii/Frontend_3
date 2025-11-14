import { useParams } from "react-router-dom"

export function PostDetail(){
    const {postId} = useParams();
    return(
        <div className="m-5">
            <p>Showing details of post ID: <span className="">{postId}</span></p>
        </div>
       
    )
}