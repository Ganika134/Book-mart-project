import React from 'react';
import { useParams } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();

  return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <h2>Book Details</h2>
      <p>Displaying details for Book ID: {id}</p>
    </div>
  );
}

export default BookDetail;
