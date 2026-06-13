import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utilities/addToDB';

const BookDetails = () => {


    const {id}=useParams();
    const bookId=parseInt(id);
    const data=useLoaderData();
    const singleBookData=data.find(book=>book.bookId===bookId);
    const{bookName,image}=singleBookData;

    const handleMarkasRead=id=>{
        addToStoredDB(id);
    }

    return (
        <div className='w-2/3 mx auto bg-gray-100'>
            <img className='w-48 p-5' src={image} alt="" />
            <button onClick={()=>handleMarkasRead(id)} className="btn btn-soft btn-info m-2"> Mark as Read</button>
            <button className="btn btn-soft btn-success m-2">Add to WishList</button>
        </div>
    );
};

export default BookDetails;