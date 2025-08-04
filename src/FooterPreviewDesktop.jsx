import React from "react";

const FooterPreviewDesktop = () => {
  const Copyright = () => (
    <p className="text-regular text-xs whitespace-nowrap">
      © Exploding Bands | Terlizzi (BA) - P.IVA 07976870720
    </p>
  );

  return (
    <footer className="bg-zinc-900 text-white py-6 px-8" style={{ position: 'static' }}>
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center justify-center gap-8">
          <a
            href="https://www.iubenda.com/termini-e-condizioni/45271178"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs hover:underline hover:text-zinc-300 transition-colors"
          >
            Termini e Condizioni
          </a>
          <a
            href="https://www.iubenda.com/privacy-policy/45271178"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs hover:underline hover:text-zinc-300 transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.iubenda.com/privacy-policy/45271178/cookie-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-regular text-xs hover:underline hover:text-zinc-300 transition-colors"
          >
            Cookie Policy
          </a>
          <Copyright />
        </div>
      </div>
    </footer>
  );
};

export default FooterPreviewDesktop;