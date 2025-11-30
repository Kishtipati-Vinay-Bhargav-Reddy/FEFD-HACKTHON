import React, { useState, useEffect } from 'react';
import Booksdata from '../../Components/Booksdata';
import Searchfield from '../../Components/Searchfield';
import Categories from '../../Components/Categories';

const Books = () => {
  const [inputValue, setInputValue] = useState('');
  const [books, setBooks] = useState([]);

  useEffect(()=>{
    const stored = localStorage.getItem('books');
    if (stored) {
      setBooks(JSON.parse(stored));
    } else {
      // let Booksdata use mockData internally; we still keep local state empty
      setBooks([]);
    }
  },[]);

  const handleSearchTxt = (txt) => setInputValue(txt);

  return (
    <div className="p-4">
      <Categories />
      <Searchfield handleText={handleSearchTxt} />
      <Booksdata title={'All Books'} inputValue={inputValue} />
    </div>
  )
}

export default Books;