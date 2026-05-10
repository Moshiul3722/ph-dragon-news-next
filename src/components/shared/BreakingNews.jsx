import React from "react";
import Marquee from "react-fast-marquee";

const news = [
  {
    id: 1,
    title:
      "Global Tech Companies Invest Billions in Artificial Intelligence Research",
  },
  {
    id: 2,
    title: "New Renewable Energy Project Powers Thousands of Homes",
  },
  {
    id: 3,
    title: "Scientists Discover Breakthrough Treatment for Rare Disease",
  },
  {
    id: 4,
    title: "International Space Mission Successfully Launches New Satellite",
  },
  {
    id: 5,
    title: "Major Sports Tournament Draws Record Number of Fans Worldwide",
  },
  {
    id: 6,
    title: "Economic Growth Expected to Rise in Emerging Markets This Year",
  },
  {
    id: 7,
    title: "Cybersecurity Experts Warn of Increasing Online Threats",
  },
  {
    id: 8,
    title: "Education Ministry Introduces New Digital Learning Platform",
  },
  {
    id: 9,
    title: "Local Farmers Benefit from Advanced Agricultural Technology",
  },
  {
    id: 10,
    title: "Researchers Develop Eco-Friendly Alternative to Plastic Packaging",
  },
];

const BreakingNews = () => {
  return (
    <div className="flex justify-between gap-4 items-center bg-gray-200 py-2 px-3 container mx-auto">
      <button className="btn bg-red-500 text-white">Latest News</button>
      <Marquee pauseOnHover={true} gradient={true} gradientColor={[255, 0, 0]}>
        {news.map((n) => (
          <span key={n.id} className="mx-4 flex items-center">
            <span className="text-[25px] mr-2 text-red-400">✦</span>
            {n.title}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default BreakingNews;
