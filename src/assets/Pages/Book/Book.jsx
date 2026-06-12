import React, { use } from 'react';
import { FaStar } from 'react-icons/fa';

const Book = ({bookData}) => {



    const {bookName,author,image,rating,category}=bookData;


    return (
       <div className="card bg-base-100 w-96 shadow-sm p-6">
    <figure className='p-4 bg-gray-100 w-2/3 mx-auto'>
    <img className='h-[166px]'
      src={image}
      alt="book" />
    </figure>
    <div className="card-body">
    <h2 className="card-title">{bookName}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating} <FaStar></FaStar></div>
    </div>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    );
};

export default Book;