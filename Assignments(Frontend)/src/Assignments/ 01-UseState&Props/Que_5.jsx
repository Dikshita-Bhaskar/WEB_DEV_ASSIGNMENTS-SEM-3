//Like Button Count

import { useState } from "react";

function LikeCount(props) {
  return <h2>Likes: {props.likes}</h2>;
}

function LikeButton(props) {
  return <button onClick={props.handleLike}>Like</button>;
}

function Que_5() {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <div>
      <h1>Like Button</h1>

      <LikeCount likes={likes} />

      <LikeButton handleLike={handleLike} />
    </div>
  );
}

export default Que_5;