'use client';

import { useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';

export default function FlipBook() {
  const bookRef = useRef<any>(null);
  const [page, setPage] = useState(0);
  const totalPages = 6;

  const nextPage = () => {
    bookRef.current?.pageFlip().flipNext();
  };

  const prevPage = () => {
    bookRef.current?.pageFlip().flipPrev();
  };

  const goToPage = (num: number) => {
    if (num >= 0 && num < totalPages) {
      bookRef.current?.pageFlip().flip(num);
    }
  };

  return (
    <div className="flipbook-container">
<HTMLFlipBook
  ref={bookRef as any}
  {...({
    width: 350,
    height: 500,
    size: 'stretch',
    minWidth: 280,
    maxWidth: 450,
    minHeight: 400,
    maxHeight: 650,
    mobileScrollSupport: true,
    onFlip: (e: any) => setPage(e.data),
    className: 'flipbook',
  } as any)}
>
        <div className="page">
          <img src="/assets/img/1.jpg" alt="" />
        </div>

        <div className="page">
          <img src="/assets/img/2.jpg" alt="" />
        </div>

        <div className="page">
         <img src="/assets/img/3.jpg" alt="" />
        </div>

        <div className="page">
          <img src="/assets/img/3.jpg" alt="" />
        </div>

        <div className="page">
          <img src="/assets/img/4.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/5.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/6.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/7.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/8.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/9.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/10.jpg" alt="" />
        </div>

                <div className="page">
          <img src="/assets/img/11.jpg" alt="" />
        </div>


        

      </HTMLFlipBook>

      {/* KONTROLLER */}
      <div className="controls">
        <button onClick={prevPage}>⬅ Geri</button>

        <span>
          {page + 1} / {totalPages}
        </span>

        <button onClick={nextPage}>İleri ➡</button>
      </div>

      {/* SAYFAYA GİT */}
      <div className="goto">
        <input
          type="number"
          min={1}
          max={totalPages}
          placeholder="Sayfa no"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              goToPage(Number((e.target as HTMLInputElement).value) - 1);
            }
          }}
        />
      </div>
    </div>
  );
}
