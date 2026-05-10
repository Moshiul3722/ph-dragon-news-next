import Link from "next/link";

const LeftSidebar = ({ categories, active_id }) => {
  return (
    <div>
      <h2 className="text-lg font-bold">All Categories</h2>
      <ul className="flex flex-col gap-3 mt-4">
        {categories.news_category.map((cat) => {
          return (
            <li
              key={cat.category_id}
              className={`${active_id === cat.category_id && "bg-slate-100"}bg-slate-100 rounded-md font-bold text-center text-lg`}
            >
              <Link href={`/category/${cat.category_id}`} className="p-2 block">
                {cat.category_name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LeftSidebar;
