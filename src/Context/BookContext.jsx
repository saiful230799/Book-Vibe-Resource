import React, { createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getAllReadListFromLocalDB } from '../utilis/localDB';


export const BookContext = createContext();

const BookProvider = ({children}) => {

    const [storedBooks, setStoredBooks] = useState([]);
    const [wishlist, setWishList] = useState([]);

    useEffect(()=> {
       const readList = getAllReadListFromLocalDB();
       console.log(readList, "getAllReadListFromLocalDB")
    })


    const handleMarkAsRead = (currentBook)=>{

        // step 1: store  book id
        // step 2: where to store
        //  step 3: array or collection
        // step 4: If the book is already exist then show a alert or toast
        // step 5: If not then add the book in the array or collection

        addToLocalDB(currentBook);

        const isExistBook = storedBooks.find(book => book.bookId === currentBook.bookId)
        if(isExistBook) {
            toast.error("The book is already exits");
        } else{
            setStoredBooks([...storedBooks, currentBook]);
            toast.success(`${currentBook.bookName} is added to list`)
        }


        console.log(currentBook, storedBooks, "book");
    };

    const handleWishlist = (currentBook)=>{
        // step 1: store  book id
        // step 2: where to store
        //  step 3: array or collection
        // step 4: If the book is already exist then show a alert or toast
        // step 5: If not then add the book in the array or collection

        const isExistInReadList = storedBooks.find((book) => book.bookId === currentBook.bookId);
        if(isExistInReadList) {
            toast.error("This book is already in read list");
            return;
        }

        const isExistBook = wishlist.find(book => book.bookId === currentBook.bookId)
        if(isExistBook) {
            toast.error("The book is already exits");
        } else{
            setWishList([...wishlist, currentBook]);
            toast.success(`${currentBook.bookName} is added to wishlist`)
        }


        console.log(currentBook, storedBooks, "book");
    };


    const data = {
        storedBooks, setStoredBooks, handleMarkAsRead, wishlist, setWishList, handleWishlist
    };
    return <BookContext.Provider value={data}>{children} </BookContext.Provider>;
};

export default BookProvider;