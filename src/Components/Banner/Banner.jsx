import React from 'react';
import bookImage from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex justify-around items-center p-16 w-full'>
            <div>
                <h1>Lorem ipsum dolor </h1>
                <button className='btn'>Primary</button>
            </div>
            <div>
                <img className='w-3/2' src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;