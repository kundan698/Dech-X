import React from "react";
import {
  JacketDatas,
  JeansData,
  JoggersData,
  MenDatas,
  ShirtData,
  ShortsData,
  TopCategoryData,
  TrousersData,
} from "./FooterData";

/* ---------- Reusable Column ---------- */
const FooterColumn = ({ data }) => {
  return (
    <div className="space-y-2 border-r border-white/20 last:border-none pr-4">
      {data.map((item, index) => (
        <p
          key={index}
          title={item.categoryName}
          className="relative cursor-pointer text-sm text-[#050505] hover:text-[#40943d] transition"
        >
          {item.categoryName}
          <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-white transition-all duration-300 hover:w-full"></span>
        </p>
      ))}
    </div>
  );
};

/* ---------- Section Title ---------- */
const SectionTitle = ({ title }) => (
  <div className="flex items-center gap-3 mb-6">
    <h5 className=" uppercase tracking-wide text-[#f90d7b]">
      {title}
    </h5>
    <div className="flex-1 h-[1px] bg-white/30"></div>
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-[#f0ffed] text-[#f90d7b] mt-16">
      <div className="max-w-[1240px] mx-auto px-4 py-10 space-y-12 text-black">

        {/* Intro */}
        <h4 className="font-semibold text-lg">
          More about shopping at <span className="text-[#10a710]">DECH-X</span> for men
        </h4>

        {/* TOP CATEGORIES */}
        <section>
          <SectionTitle title="Top Categories" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-black">
            <FooterColumn data={TopCategoryData} />
            <FooterColumn data={ShirtData} />
            <FooterColumn data={JoggersData} />
            <FooterColumn data={ShortsData} />
            <FooterColumn data={TrousersData} />
            <FooterColumn data={JeansData} />
          </div>
        </section>

        {/* POPULAR SEARCHES */}
        <section>
          <SectionTitle title="Popular Searches" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <FooterColumn data={MenDatas} />
            <FooterColumn data={JacketDatas} />
            <FooterColumn data={MenDatas} />
            <FooterColumn data={JacketDatas} />
            <FooterColumn data={MenDatas} />
            <FooterColumn data={JacketDatas} />
          </div>
        </section>

        {/* ACCESSORIES */}
        <section>
          <SectionTitle title="Most Popular Accessories" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <FooterColumn data={MenDatas} />
            <FooterColumn data={JacketDatas} />
            <FooterColumn data={MenDatas} />
            <FooterColumn data={JacketDatas} />
          </div>
        </section>

        {/* Bottom Bar */}
        <div className="border-t border-[#ccc]  border-solid pt-6 text-center text-sm text-[#000000e5]">
        All Right Reserved: © {new Date().getFullYear()} DECH-X • Crafted for modern Ecommerce App
              <p>Developed by : Er.Kundan Kumar Patel</p>
        </div>
      </div>
    </footer>
  );
}

