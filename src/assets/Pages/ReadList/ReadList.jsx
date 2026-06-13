import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../../Utilities/addToDB';
import Book from '../Book/Book';

const ReadList = () => {

    const[readList,setReadList]=useState([]);

    const data=useLoaderData();

    useEffect(()=>{
        const storedBooks=getStoredBook();
        const convertedStoredBooks=storedBooks.map(id=>parseInt(id));
        const myReadList=data.filter(book=>convertedStoredBooks.includes(book.bookId));
        setReadList(myReadList);
    },[])
    
    return (
        <div>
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