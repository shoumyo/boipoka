import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {


    const {id}=useParams();
    const bookId=parseInt(id);
    const data=useLoaderData();
    const singleBookData=data.find(book=>book.bookId===bookId);
    const{bookName,image}=singleBookData;
    return (
        <div className='w-2/3 mx auto'>
            <img className='w-48' src={image} alt="" />
            <button className="btn btn-soft btn-info m-2">Read</button>
            <button className="btn btn-soft btn-success m-2">WishList</button>
        </div>
    );
};

export default BookDetails;