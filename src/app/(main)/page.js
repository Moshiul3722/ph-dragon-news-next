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

export default async function Home() {
  const categories = await getCategories();
  console.log();
  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-10">
      <div className="col-span-3">
        <LeftSidebar categories={categories} active_id={"05"}></LeftSidebar>
      </div>
      <div className="font-bold text-3xl bg-yellow-100 col-span-6">
        All News
      </div>
      <div className="text-lg col-span-3 font-bold">
        <RightSidebar></RightSidebar>
      </div>
    </div>
  );
}
