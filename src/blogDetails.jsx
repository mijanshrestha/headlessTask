import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function BlogDetails() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
        fetch(`
            https://bpcghheadless.wpenginepowered.com/wp-json/cgh//project/?slug=${slug}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((err) => console.error(err));
  }, [slug]);

  if (!blog) return <p>Loading...</p>;
const imageUrl = blog.content[0].files[0].imageData.sizes[0][0];
const textBlock = blog.content.find((block)=> block.type === "text");
  return (
    <div>
        <div className="full-length-image">
            <img src={imageUrl} alt={blog.title} />
        </div>
        <div className="blog-details">
            <h1>{blog.title}</h1>
              <h5>{blog.type}</h5>
        </div>
        <div className="blog-content">
             <div dangerouslySetInnerHTML={{ __html: textBlock.content }} />
        </div>
        
    </div>
  );
}

export default BlogDetails;
