import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utilities/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { toast, ToastContainer } from 'react-toastify';

  const MySwal = withReactContent(Swal);

const BookDetails = () => {


    const {id}=useParams();
    const bookId=parseInt(id);
    const data=useLoaderData();
    const singleBookData=data.find(book=>book.bookId===bookId);
    const{bookName,image}=singleBookData;

    const handleMarkasRead=id=>{  

    MySwal.fire({
     title: "Drag me!",
    icon: "success",
    draggable: true
    })
        toast("wow");
        addToStoredDB(id);
    }

    return (
        <div className='w-2/3 mx auto bg-gray-100'>
            <img className='w-48 p-5' src={image} alt="" />
            <h5>{bookName}</h5>
            <ToastContainer></ToastContainer>
            <button onClick={()=>handleMarkasRead(id)} className="btn btn-soft btn-info m-2"> Mark as Read</button>
            <button className="btn btn-soft btn-success m-2">Add to WishList</button>
        </div>
    );
};

export default BookDetails;