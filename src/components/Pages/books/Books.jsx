import React, { useContext, useState } from 'react';
import { BookContext } from '../../../Context/BookContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedReadList from '../../listedBooks/ListedReadList';
import ListedWishList from '../../listedBooks/ListedWishList';

const Books = () => {
    const [sortingType, setSortingType] = useState("");

    console.log(sortingType, "sortingType");

    const {storedBooks, wishlist} = useContext(BookContext);
        console.log(storedBooks, wishlist, 'bookContext');
    return (
        <div className='max-w-6xl mx-auto my-3'>
           {/* Read list: {storedBooks.length} <br />
           Wish list: {wishlist.length} */}
           <div className='flex justify-center my-3'>
                <div className="dropdown dropdown-start">
                    <div tabIndex={0} role="button" className="btn m-1">Sort by : {sortingType} ⬇️</div>
                
                <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li onClick={()=> setSortingType('pages')}><a>Pages</a></li>
                    <li onClick={()=> setSortingType('rating')}><a>Rating</a></li>
                </ul>
                </div>
           </div>

           <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <ListedReadList sortingType={sortingType}/>
    </TabPanel>
    <TabPanel>
      <ListedWishList sortingType={sortingType}/>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;