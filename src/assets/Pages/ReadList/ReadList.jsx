import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../../Utilities/addToDB';
import Book from '../Book/Book';

const ReadList = () => {

    const[readList,setReadList]=useState([]);
    const[sort,setSort]=useState("");

    const data=useLoaderData();

    useEffect(()=>{
        const storedBooks=getStoredBook();
        const convertedStoredBooks=storedBooks.map(id=>parseInt(id));
        const myReadList=data.filter(book=>convertedStoredBooks.includes(book.bookId));
        setReadList(myReadList);
    },[])

    const handleSort=(type)=>{
        setSort(type);
        if(type==="pages"){
            const sortedbyPages=[...readList].sort((a,b)=>a.totalPages-b.totalPages);
            setReadList(sortedbyPages);
        }
        if(type==="ratings"){
            const sortedByRatings=[...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortedByRatings);
        }
    }
    
    return (
        <div>
            <details className="dropdown">
  <summary className="btn m-1">Sort by : {sort?sort:""}</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
    <li><a onClick={()=>handleSort("ratings")}>Ratings</a></li>
  </ul>
</details>
            <Tabs>
    <TabList>
      <Tab>Read Book List</Tab>
      <Tab>My wishList</Tab>
    </TabList>

    <TabPanel>
      <h2>my readlist= {readList.length}</h2>
      {
        readList.map(b=><Book key={b.bookId} bookData={b}></Book>)
      }
    </TabPanel>
    <TabPanel>
      <h2>My wishList</h2>
    </TabPanel>
    </Tabs>
        </div>
    );
};

export default ReadList;