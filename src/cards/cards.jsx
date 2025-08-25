import React from "react";

const Card =({blog}) =>{
    return(
            <div className="column card" key={blog.order}>
                <img src={blog.thumbnail.sizes[0][0]} alt={blog.title} />
                <div className="card__content">
                    <h4>{blog.title}</h4> <p>{blog.subtitle}</p>
                </div>
            </div>
    )
}
export default Card;