import LeftSidebar from "@/components/homepage/news/LeftSidebar";
import RightSidebar from "@/components/homepage/news/RightSidebar";
import Image from "next/image";

async function getCategories() {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data;
}

async function getCategoryById(category_id) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${category_id}`,
  );
  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const categories = await getCategories();
  const getNews = await getCategoryById("01");
  console.log(getNews, "from home");

  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-10">
      <div className="col-span-3">
        <LeftSidebar categories={categories} active_id={"01"}></LeftSidebar>
      </div>
      <div className="font-bold text-3xl bg-yellow-100 col-span-6">
        All News
        <div className="space-y-4">
          {getNews.map((news, index) => (
            <div
              key={index}
              className="font-normal text-[16px] border border-red-400 p-4 rounded-md"
            >
              {news.title}
            </div>
          ))}
        </div>
      </div>
      <div className="text-lg col-span-3 font-bold">
        <RightSidebar></RightSidebar>
      </div>
    </div>
  );
}
