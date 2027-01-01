import React from 'react';

const CONVERSION_ROWS: [string, string][] = [
  ['१ तोला = ११.६६४ ग्राम', '१ ग्राम = १०० पोइन्ट'],
  ['१ तोला = १६ आना', '१ ग्राम = १००० मिलिग्राम'],
  ['१ तोला = १०० लाल', '१ तोला = १२ मासा / ९६ रती'],
];

export const ReferenceTable: React.FC = () => {
  return (
    <section className="rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-sm">
      <h2 className="text-sm sm:text-[15px] font-bold text-stone-800 mb-3">
        ⚖️ तौल रूपान्तरण तालिका (नेपाली प्रचलन)
      </h2>

      <div className="overflow-hidden rounded-xl border border-stone-200/80 divide-y divide-stone-200/70">
        {CONVERSION_ROWS.map(([left, right]) => (
          <div
            key={left}
            className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/70 bg-stone-50/50 text-[13px] text-stone-700"
          >
            <div className="px-3.5 py-2.5 font-medium tabular-nums">{left}</div>
            <div className="px-3.5 py-2.5 font-medium tabular-nums">{right}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
