import React, { use, useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../../Context/BookContext';

// const booksPromise = fetch('/booksData.json').then(res=> res.json());

const BookDetails = () => {
    const {bookId:bookParamsId} = useParams();
    // console.log(typeof bookParamsId, "bookId");

    // const books = use(booksPromise);
    // console.log(books, "books");

    const books = useLoaderData();
    // console.log(books, "books");
    const expectedBook = books.find(book=> book.bookId === Number(bookParamsId));
    // console.log(expectedBook, "expectedBook");

    const {bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing,} = expectedBook;

    const {handleMarkAsRead, handleWishlist} = useContext(BookContext);
    // console.log(handleMarkAsRead, storedBooks, 'bookContext')

    
    return (
        <div className="grid grid-cols-2 shadow-sm max-w-6xl mx-auto">
  <figure className="bg-base-200 h-[400px] flex items-center justify-center mt-6 mb-6 rounded-xl">
  <img
    src={image}
    alt="Album"
    className="h-80 object-contain"
  />
</figure>
  <div className="card-body space-y-3 flex1">
    <h2 className="card-title text-2xl">{bookName}</h2>
    <h2 className="card-title">By:{author}</h2>
    <p className='py-2 border-y'>{category}</p>
    <p>Review:{review}</p>
    <div className='flex items-center gap-11 '>
      {tags.map((tag, ind) => (
       <div key={ind} className="badge text-green-500 bg-green-100 font-semibold">{tag}</div>))}</div>
    <div className="border-t space-y-3">
        <div className='flex justify-between items-center gap-2'>
            <span>Number of pages:</span><span>{totalPages}</span>
        </div>
        <div className='flex justify-between items-center gap-2'>
            <span>publisher:</span><span>{publisher}</span>
        </div>
        <div className='flex justify-between items-center gap-2'>
            <span>Publisher time:</span><span>{yearOfPublishing}</span>
        </div>
      <div className='flex items-center gap-2'>
        <button className="btn" onClick={()=> handleMarkAsRead(expectedBook)}>Mark as read</button>
        <button className="btn btn-primary" onClick={()=> handleWishlist(expectedBook)}>Add to Wishlist</button>
      </div>
    </div>
  </div>
</div>
    );
};

export default BookDetails;