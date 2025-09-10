import React, { useEffect, useState } from 'react';
import './App.css'; 

const App = () => {
  const [data, setData] = useState([]);

  const Getdata = () => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => console.error('Error fetching data:', error));
  };

  useEffect(() => {
    Getdata();
  }, []);

  return (
    <div className='container-fluid mt-5'>
      <div className='row'>
        <div className='text-center bg-dark text-light p-3'>
          <h1>Products</h1>
        </div>
        {data.map((val) => (
          <div className='col-md-3 mb-4 mt-3' key={val.id}>
            <div className='card h-100 text-center bg-dark text-white'>
              <div className='card-header text-danger fw-bold'>
                <h5 className="card-title ">{val.title}</h5>
              </div>
              <div className='card-body '>
                <img
                  className='product-img'
                  src={val.image}
                  alt={val.title}
                />
                <h6 className="mt-3 fw-bold text-uppercase">{val.category}</h6>
                <p className="description">{val.description}</p>
              </div>
              <div className='card-footer'>
                <p className='fw-bold text-success'>Price: ${val.price}</p>
                <p>Rating: {val.rating.rate} ({val.rating.count} reviews)</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
