import React, { useState } from 'react';
import ShowElements from "./ShowElements";
import ShowPreview from "./ShowPreview";

function FirstPage() {
  const [showElements, setShowElements] = useState(true); // false or true

  return (
    <div>
      {showElements ? <ShowElements /> : <ShowPreview />}
    </div>
  );
}

export default FirstPage;