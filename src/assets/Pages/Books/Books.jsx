import React, { useEffect, useState } from 'react';

const Books = () => {
    const [allbooks,setAllbooks]=useState([]);
    useEffect(()=>{
        fetch('booksData.json')
        .then(res=>res.json())
        .then(data=>setAllbooks(data));
    })
    return (
        <div>
            Books
        </div>
    );
};

export default Books;