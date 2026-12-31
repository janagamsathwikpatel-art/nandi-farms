"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface TestimonialItem {
  id: string;
  author: string;
  content: string;
  rating: number;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    author: "ANBAJAGANE R.",
    content: "Taste at optimum level ! I loved the taste ! It was neither too sweet nor flavourless ! Delightful blend of organic bilona ghee & coconut ! Every bite counted many nutritions !",
    rating: 5,
  },
  {
    id: "test-2",
    author: "ANANYA",
    content: "Yummy! Love the organic bilona cow ghee. You get authentic grainy texture and rich golden aroma. Truly pure & delicious. Made our daily cooking so healthy.",
    rating: 5,
  },
  {
    id: "test-3",
    author: "SHRADHA RAJENDRRA.",
    content: "Hello, I like your products. Cold pressed oils, bilona ghee, A2 milk etc.. I like it.. I enjoy your Original Organic Food.. awesome taste.. totally healthy food..",
    rating: 5,
  },
  {
    id: "test-4",
    author: "YUKTI S.",
    content: "It is always wonderful ordering from Nandi Farms. They have a wonderful collection of organic oils, A2 ghee, and fresh produce. Kudos team for keeping stock always fresh.",
    rating: 5,
  },
  {
    id: "test-5",
    author: "PRIYA SHARMA",
    content: "The cold wood pressed mustard oil is exceptionally authentic. Unprocessed, zero chemicals, and doorstep express delivery within 2 hours in Hyderabad!",
    rating: 5,
  },
];

export function CustomerReviews() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleItems = Array.from({ length: 3 }, (_, index) =>
    TESTIMONIALS[(startIndex + index) % TESTIMONIALS.length],
  );

  return (
    <section
      className="border-y border-[#dfd2bb] bg-[#f8f3e8] px-4 py-10 sm:px-8 sm:py-14 lg:px-12"
      aria-labelledby="customer-reviews-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a6b45] sm:text-[11px]">
              Notes from our customers
            </p>
            <h2
              id="customer-reviews-title"
              className="font-serif text-[clamp(27px,3.4vw,42px)] font-semibold leading-tight tracking-[-0.025em] text-[#57221e]"
            >
              Customer Reviews
            </h2>
          </div>
          <div className="flex shrink-0 gap-2 pb-1">
            <button
              type="button"
              onClick={() => setStartIndex((index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cbbd9f] bg-[#fffdf8] text-[#263d2d] transition hover:bg-[#263d2d] hover:text-white"
              aria-label="Previous customer reviews"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((index) => (index + 1) % TESTIMONIALS.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cbbd9f] bg-[#fffdf8] text-[#263d2d] transition hover:bg-[#263d2d] hover:text-white"
              aria-label="Next customer reviews"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
          {visibleItems.map((item, index) => (
            <article
              key={`${item.id}-${startIndex}`}
              className={`${index === 0 ? "flex" : index === 1 ? "hidden md:flex" : "hidden xl:flex"} min-h-[190px] flex-col justify-between rounded-2xl border border-[#e5dac6] bg-[#fffdf8] p-5 shadow-[0_5px_20px_rgba(62,47,25,0.045)] sm:min-h-[205px] sm:p-6`}
            >
              <div>
                <div className="mb-3 flex gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }, (_, starIndex) => (
                    <Star key={starIndex} className="h-3.5 w-3.5 fill-[#c59643] text-[#c59643]" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-serif text-[15px] leading-[1.55] text-[#423b31] sm:text-[16px]">
                  “{item.content}”
                </p>
              </div>
              <p className="mt-4 border-t border-[#e8dfd1] pt-3 text-[10px] font-bold tracking-[0.12em] text-[#52614c]">
                {item.author}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
