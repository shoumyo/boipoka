import React from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const ReadList = () => {

    const data=useLoaderData();
    
    return (
        <div>
            <Tabs>
    <TabList>
      <Tab>Read Book List</Tab>
      <Tab>My wishList</Tab>
    </TabList>

    <TabPanel>
      <h2>Read Book List </h2>
    </TabPanel>
    <TabPanel>
      <h2>My wishList</h2>
    </TabPanel>
    </Tabs>
        </div>
    );
};

export default ReadList;