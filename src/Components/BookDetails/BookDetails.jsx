import React from 'react';
import { useParams } from 'react-router';

const BookDetails = () => {


    const {id}=useParams();

    return (
        <div>
            BookDeatails
        </div>
    );
};

export default BookDetails;