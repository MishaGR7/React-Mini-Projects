import React from 'react';
import { useEffect, useState } from 'react';
import { Collection } from './Collection';
import './index.scss';

const cats = [
  { "name": "All" },
  { "name": "Sea" },
  { "name": "Mountains" },
  { "name": "Architecture" },
  { "name": "Cities" }
];

function App() {
  const [collections, setCollections] = useState([]);
  const [searchValue, setSearchValue] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [categoryId, setCategoryId] = React.useState(0);


  useEffect(() => {
    setIsLoading(true);

    const category = categoryId ? `?category=${categoryId}` : '';

    fetch(`/data.json?${category}`)
      .then((res) => res.json())
      .then((json) => {
        const filteredByCategory = categoryId ? json.collections.filter(obj => obj.category === categoryId) : json.collections;
        
        const limit = 3;
        const startIndex = (page - 1) * limit;
        const paginatedData = filteredByCategory.slice(startIndex, startIndex + limit);
        
        setCollections(paginatedData);
      }).finally(() => {
        setIsLoading(false);
      });
  }, [categoryId, page]);

  return (
    <div className="App">
      <h1>My collection photos</h1>

      <div className="top">
        <ul className="tags">
          {
            cats.map((cat, index) => (
              <li className={categoryId === index ? 'active' : ''} onClick={() => setCategoryId(index)} key={index}>{cat.name}</li>
            ))
          }
        </ul>
        <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} className="search-input" placeholder="Search by name" />
      </div>

      <div className="content">
        {isLoading ? (<h2>Loading...</h2>)
        : (collections.filter(obj => obj.name.toLowerCase().includes(searchValue.toLowerCase())).map((collection, index) => (
          <Collection
            key={index}
            name={collection.name}
            images={collection.photos}
          />
        )))}
      </div>

      <ul className="pagination">
        {
          [...Array(3)].map((_, index) => (
            <li className={page === index + 1 ? 'active' : ''} onClick={() => setPage(index + 1)} key={index}>{index+1}</li>

          ))
        }
      </ul>
    </div>
  );
}


export default App;
