import { useParams } from "react-router-dom";
import { Posts } from "../data/mockdata";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const post = Posts.find((p) => p.id === id);

  if (post!) {
    return <h1>Post not found</h1>;
  }
  return (
    <div className="mylife-card">
      <h1>Post Detail Page</h1>
      <p>Post ID: {id}</p>
      <p>Post information will appear here.</p>
    </div>
  );
};


export default PostDetail;