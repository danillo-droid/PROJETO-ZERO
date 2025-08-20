import React, { useState } from 'react';

function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(50);

  const handleClick = () => {
    if (liked) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setLiked(!liked);
  };

  return (
    <button onClick={handleClick}>
      {liked ? '👍' : '🤍'} {count}
    </button>
  );
}

export default LikeButton;
