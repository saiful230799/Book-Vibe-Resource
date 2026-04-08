import React from 'react';
import bookImg from '../../assets/pngwing-1.png'

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 max-w-6xl mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between px-6 lg:px-24">
    <img
      src={bookImg}
      className="max-w-sm rounded-lg"
    />
    <div>
      <h1 className="text-5xl font-bold">Books to freshen up <br />your bookshelf</h1>
      <button className="btn btn-success mt-4">View The List</button>
    </div>
  </div>
</div>
    );
};

export default Banner;