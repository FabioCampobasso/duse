import React, { useState, useEffect } from "react";

const ResponsiveFooter = () => {
  const [screenSize, setScreenSize] = useState("large");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setScreenSize("small");
      } else if (window.innerWidth < 1024) {
        setScreenSize("medium");
      } else {
        setScreenSize("large");
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const Copyright = () => (
    <p className="text-regular text-xs whitespace-nowrap px-2">
      © Exploding Bands | Terlizzi (BA) - P.IVA 07976870720
    </p>
  );

  if (screenSize === "small") {
    return (
      <footer className="bg-gray text-white flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center space-y-2 mb-4">
          <a
            href="https://drive.google.com/file/d/1U8pplYhOkltGlxwGoLRP4kkv49teKkqY/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs mb-1"
          >
            Termini e Condizioni
          </a>
          <a
            href="https://drive.google.com/file/d/1ppB8ikDnkCeIlEmu07Rl5sCfln0i3NmP/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs mb-1"
          >
            Privacy Policy
          </a>
          <span className="text-regular text-xs whitespace-nowrap px-2">
            Questo sito non contiene cookies
          </span>
        </div>
        <Copyright />
      </footer>
    );
  }

  return (
    <footer className="bg-gray text-white py-4 px-4 lg:px-6">
      {" "}
      {/* Ridotto padding */}
      <div className="max-w-screen-xl mx-auto">
        <div
          className={`flex flex-wrap ${
            screenSize === "medium" ? "justify-center" : "justify-between"
          } items-center gap-4`}
        >
          <a
            href="https://drive.google.com/file/d/1U8pplYhOkltGlxwGoLRP4kkv49teKkqY/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs hover:underline"
          >
            {" "}
            {/* Ridotta dimensione testo */}
            Termini e Condizioni
          </a>
          <a
            href="https://drive.google.com/file/d/1ppB8ikDnkCeIlEmu07Rl5sCfln0i3NmP/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs hover:underline"
          >
            {" "}
            {/* Ridotta dimensione testo */}
            Privacy Policy
          </a>
          <span className="text-regular text-xs whitespace-nowrap">
            {" "}
            {/* Ridotta dimensione testo */}
            Questo sito non contiene cookies
          </span>
          {screenSize === "large" && <Copyright />}
        </div>
        {screenSize === "medium" && (
          <div className="mt-2 text-center">
            {" "}
            {/* Ridotto margin */}
            <Copyright />
          </div>
        )}
      </div>
    </footer>
  );
};

export default ResponsiveFooter;
