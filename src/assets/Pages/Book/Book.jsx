import React, { use } from 'react';

const Book = ({bookData}) => {



    const {bookName,author,image}=bookData;


    return (
       <div className="card bg-base-100 w-96 shadow-sm">
  <figure className='p-3'>
    <img className='h'
      src={image}
      alt="book" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    );
};

export default Book;