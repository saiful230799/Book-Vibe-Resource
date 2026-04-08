import React, { useContext } from 'react';
import Banner from '../../Homepage/Banner';
import AllBooks from '../../Homepage/AllBooks';
import { BookContext } from '../../../Context/BookContext';

const Homepage = () => {
    const bookContext = useContext(BookContext)
        console.log(bookContext, 'bookContext')
    return (
        <div>
            <Banner/>
            <AllBooks/>
        </div>
    );
};

export default Homepage;