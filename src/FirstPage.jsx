import React from "react";
import ShowElements from "./ShowElements";
import ShowPreview from "./ShowPreview";
import { useDateContext } from "./contexts/DateContext";

function FirstPage() {
  const { previewMode } = useDateContext();
  return <div>{previewMode ? <ShowPreview /> : <ShowElements />}</div>;
}

export default FirstPage;
