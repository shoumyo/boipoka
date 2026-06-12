import React, { use } from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const Book = ({bookData}) => {



    const {bookName,author,image,rating,category,tags,yearOfPublishing,publisher,review,bookId}=bookData;


    return (
       <Link to={`/bookDetails/${bookId}`}>
        <div className="card bg-base-100 w-96 shadow-sm p-6">
    <figure className='p-4 bg-gray-100 w-2/3 mx-auto'>
    <img className='h-[166px]'
      src={image}
      alt="book" />
    </figure>
    <div className="card-body">
        <div className='flex justify-center gap-6'>
            {
                tags.map(tag=><button className='btn'>{tag}</button>)
            }
        </div>
    <h2 className="card-title">{bookName}</h2>
    <div className='flex'>
        <p className='font-bold'>{author}</p>
    <div className='badge badge-secondary'>{yearOfPublishing}</div>
    </div>
    <br />
    <p><small>{review}</small></p>
    <br />
    <p>Publised by <b>{publisher}</b></p>
    <div className='border-t border-dashed'></div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating} <FaStar></FaStar></div>
    </div>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
       </Link>
    );
};

export default Book;