
import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  function handleClick() {
    setLikes((prev) => prev + 1);
  }

  return (
    <div>
      <button onClick={handleClick}>❤️ {likes}</button>
      <button onClick={() => setLikes(0)}>Reset</button>
    </div>
  );
}

export default LikeButton;
