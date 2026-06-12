import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({booksData}) => {
    // const [allbooks,setAllbooks]=useState([]);
    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>setAllbooks(data));
    // })

    // const bookPromise=fetch('./booksData.json')
    //     .then(res=>res.json());

    return (
        <div >
            <h1 className='text-3xl text-center p-6'>Books</h1>
            <Suspense fallback={<span>Loading...</span>}>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                booksData.map(bookData=><Book key={bookData.bookId} bookData={bookData}></Book>)
            }
            </div>
            </Suspense>
        </div>
    );
};

export default Books;