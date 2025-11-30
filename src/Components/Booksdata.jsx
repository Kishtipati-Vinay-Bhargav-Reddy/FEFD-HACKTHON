import React from 'react';
import BookCard from './BookCard';
import { bookData } from '../utils/mockData';

const Booksdata = ({ title = 'Books', inputValue = '' }) => {
  const filtered = bookData.filter(b => {
    if(!inputValue) return true;
    const q = inputValue.toLowerCase();
    return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || (b.type||'').toLowerCase().includes(q);
  });

  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold mb-4">{title} ({filtered.length})</h2>
      <div className="flex flex-wrap gap-4">
        {filtered.map(b => <BookCard key={b.id} book={b} />)}
      </div>
    </div>
  )
}

export default Booksdata;