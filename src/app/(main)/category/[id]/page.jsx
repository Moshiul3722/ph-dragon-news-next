import LeftSidebar from "@/components/homepage/news/LeftSidebar";
import RightSidebar from "@/components/homepage/news/RightSidebar";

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

const NewsCategoryById = async ({ params }) => {
  const { id } = await params;
  //   console.log(paramsRes, "News Category By Id");
  const categories = await getCategories();
  const getNews = await getCategoryById(id);

  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-10">
      <div className="col-span-3">
        <LeftSidebar categories={categories} active_id={id}></LeftSidebar>
      </div>
      <div className="font-bold text-3xl bg-yellow-100 col-span-6">
        All News
        <div className="space-y-4">
          {getNews.length > 0 ? (
            getNews.map((news, index) => (
              <div
                key={index}
                className="font-normal text-[16px] border border-red-400 p-4 rounded-md"
              >
                {news.title}
              </div>
            ))
          ) : (
            <h2 className="flex justify-center items-center">No news found</h2>
          )}
        </div>
      </div>
      <div className="text-lg col-span-3 font-bold">
        <RightSidebar></RightSidebar>
      </div>
    </div>
  );
};

export default NewsCategoryById;
