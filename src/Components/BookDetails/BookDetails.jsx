import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {


    const {id}=useParams();
    const data=useLoaderData();

    return (
        <div>
            BookDeatails
        </div>
    );
};

export default BookDetails;