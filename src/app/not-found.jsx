import Link from "next/link";
import React from "react";

const NotFoundPage = () => {
  return (
    <div className="h-[80vh] flex justify-center items-center flex-col">
      <h2 className="font-bold text-5xl text-purple-500">
        This page is Not found
      </h2>
      <button className="btn bg-purple-400 text-white mt-4">
        <Link href={"/"}>Back to Home</Link>
      </button>
    </div>
  );
};

export default NotFoundPage;
