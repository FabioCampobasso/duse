import React from "react";
import { sinossiShort, sinossiRest } from "../movie_details.js";

const Sinossi = ({ isExpanded, setIsExpanded }) => (
  <div>
    <p className="text-zinc-100 text-justify m-sinossi text-regular correct-sillab-justify mb-4">
      <span className="correct-sillab-justify  ">{sinossiShort}</span>
      <span className="lg:hidden">
        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="text-[#4488a4] ml-1 font-medium inline text-bold"
          >
            ...Mostra altro
          </button>
        )}
      </span>
      {(isExpanded || window.innerWidth >= 1024) && (
        <>
          <span className="correct-sillab-justify">{sinossiRest}</span>
          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="text-[#4488a4] ml-1 font-medium inline lg:hidden text-bold"
            >
              Mostra meno
            </button>
          )}
        </>
      )}
    </p>
  </div>
);

export default Sinossi;
