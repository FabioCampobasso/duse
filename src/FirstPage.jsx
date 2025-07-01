import React from "react";
import ShowElements from "./ShowElements";
import ShowPreview from "./ShowPreview";
import { releasePreviewDate } from "../movie_details.js";
import { useDateContext } from "./contexts/DateContext";

function FirstPage() {
  const { currentDate } = useDateContext();
  const [day, month, year] = releasePreviewDate.split(".");
  const release = new Date(year, month - 1, day);

  const showElements = currentDate >= release;

  return <div>{showElements ? <ShowElements /> : <ShowPreview />}</div>;
}

export default FirstPage;
