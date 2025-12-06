import React, { useState } from 'react';
import Rating from '@mui/material/Rating';

function ProductRating({ rating }) {
  // initialize with API rating if available
  const [userRating, setUserRating] = useState(rating?.rate || 0);

  return (
    <div>
      <Rating
        value={userRating}
        precision={0.5}
        onChange={(event, newValue) => {
          setUserRating(newValue);   // ✅ updates dynamically
          // Optionally: send newValue to backend via axios.post(...)
        }}
      />
      {rating?.count && <small>{rating.count} reviews</small>}
    </div>
  );
}

export default ProductRating;
