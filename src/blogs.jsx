import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Card from "./cards/cards";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortingList, setSortingList] = useState([]);
  const [activeSort, setActiveSort] = useState("");
  useEffect(() => {
    setLoading(true);
    fetch("https://bpcghheadless.wpenginepowered.com/wp-json/cgh/work/?total=-1&home=true&sort=curated")
      .then((res) => res.json())
      .then((data) =>   {
        setBlogs(data);
        console.log(data);
        setLoading(false);
      })
      .catch(() => {
              console.error("Error fetching data:", error);

      })
      .finally(() => setLoading(false));
  }, []);

  const handleAlphabetically = () => {
    const sortingList = [...blogs].sort((a, b) => a.title.localeCompare(b.title));
    setSortingList(sortingList);
    setActiveSort("alphabetically");
  }
  const handleDateSorting = () => {
    const sortingList = [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date));
    setSortingList(sortingList);
    console.log(sortingList);
     setActiveSort("dateSorted");
  }

  return (
    <div>
      <div className="sortingArea">
        <ul>
          <li onClick={handleAlphabetically} className={activeSort === 'alphabetically' ? 'active' : ''}>A-Z</li>
          <li onClick={handleDateSorting} className={activeSort === 'dateSorted' ? 'active' : ''}>Sort By date</li>
        </ul>
      </div>
     <div className="row">
        {(sortingList.length ? sortingList : blogs).map((blog) => (
              <Link key={blog.slug} to={`/blog/${blog.slug}`}>
                <Card blog={blog} />
              </Link>
            ))}
     </div>
   
 
      {/* <h2>{current.question}</h2>

      <button onClick={handleNext} disabled={!selected}>
        {currentQ === questions.length - 1 ? "Finish" : "Next"}
      </button>*/}
    </div> 
  );
};

export default Blogs;
