import React from 'react';
import { Link } from 'react-router';

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const BRAND_NAME = 'ORANGE';
  const CONTACT_HREF = 'mailto:business@landonorris.com';

  return (
    <div className="items-center flex justify-between pointer-events-none fixed left-[0%] top-[0%] right-[0%] z-[120]">
      <div className="items-center flex justify-between pointer-events-none relative w-full left-[0%] top-[0%] right-[0%] p-[22.2222px] z-[50]">
        <Link to="/" className="block max-w-full origin-[0px_0px]">
          <div className="h-[66.6667px] flex items-center">
            <span
              className="font-extrabold uppercase tracking-[-0.04em] text-[32px] leading-none text-[rgb(17,_17,_18)]"
              style={{ fontVariationSettings: '"wdth" 86, "wght" 850' }}
            >
              {BRAND_NAME}
            </span>
          </div>
        </Link>
        <div className="items-start flex justify-start origin-[100%_0px] gap-[11.1111px]">
          <a
            href={CONTACT_HREF}
            className="items-center border flex justify-center max-w-full h-[66.6667px] bg-[#FFB7C5] border-[#FFB7C5] text-[rgb(40,_44,_32)] pt-0 pr-[17.7778px] pb-0 pl-[17.7778px] shrink-[0] rounded-[0.6rem] pointer-events-auto"
          >
            <div className="items-center flex justify-center gap-[11.1111px]">
              <div className="items-center aspect-square flex justify-center relative w-[21.3333px]">
                <div className="flex h-[21.3333px]">
                  <div className="table content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
                  <div className="fill-none size-full overflow-hidden align-middle">
                    <img
                      src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F7aa88c4c8cbe1d77e2c8e70bb0b1d05885d12b9f.svg?generation=1777189216780603&alt=media"
                      className="block size-full"
                      alt="Contact icon"
                    />
                  </div>
                  <div className="table content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
                </div>
              </div>
              <div className="overflow-clip">
                <div
                  aria-label="Contact"
                  className="font-extrabold uppercase whitespace-pre-line text-[22.2222px] leading-[22.2222px]"
                  style={{ fontVariationSettings: '"wdth" 86', textShadow: "rgb(40, 44, 32) 0px 22.2222px 0px" }}
                >
                  {['C', 'o', 'n', 't', 'a', 'c', 't'].map((letter, i) => (
                    <span
                      key={i}
                      className="inline-block uppercase"
                      style={{ fontVariationSettings: '"wdth" 86', textDecoration: "none", textShadow: "rgb(40, 44, 32) 0px 22.2222px 0px" }}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
          <button
            aria-label="Open navigation menu"
            role="button"
            onClick={onMenuClick}
            className="items-center aspect-square flex justify-center text-center w-[66.6667px] h-[66.6667px] bg-black/0 text-[rgb(17,_17,_18)] rounded-[0.822225rem] pointer-events-auto"
            style={{ appearance: "button" }}
          >
            <div className="text-center w-[66.6667px] h-[66.6667px]">
              <div className="table text-center content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
              <img
                src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F0a43ca43e095fa685f8c2ecf8c6c7f5b9b94cdf1.png?generation=1776330603767040&alt=media"
                className="inline-block size-full overflow-clip text-center aspect-[auto_79_/_79]"
                style={{ textDecoration: "none" }}
                alt="Menu"
              />
              <div className="table text-center content-['']" style={{ gridArea: "1 / 1 / 2 / 2" }}></div>
            </div>
          </button>
        </div>
        <div className="items-center flex h-full justify-center pointer-events-none absolute left-[0%] top-[0%] right-[0%] z-[1]">
          <Link
            to="/"
            className="items-center flex justify-center max-w-full text-[rgb(84,_87,_76)] gap-[22.2222px]"
          >
            <div className="w-[48.8889px] h-[48.8889px] text-[rgb(75,_78,_67)] rounded-full border border-[rgba(75,78,67,0.35)] flex items-center justify-center">
              <span
                className="font-extrabold uppercase text-[12px] tracking-[0.08em] leading-none"
                style={{ fontVariationSettings: '"wdth" 86, "wght" 850' }}
              >
                HTH
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
