import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './CareerList.css';

const CareerList = () => {
  const [careers, setCareers] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const token = localStorage.getItem('token');
  console.log('Token:', token); 

 

  useEffect(() => {
    fetchCareers();
    fetchBookmarks();
  }, []);

  const fetchCareers = async () => {
    const res = await axios.get('http://localhost:5000/api/careers');
    setCareers(res.data);
  };

  const fetchBookmarks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/bookmarks', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookmarks(res.data.map(b => b.career._id));
    } catch (err) {
      console.error('Error loading bookmarks:', err);
    }
  };

  const toggleBookmark = async (careerId) => {
    console.log('Toggling bookmark for', careerId);
    try {
      const res = await axios.post('http://localhost:5000/api/bookmarks', 
        { careerId }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Optimistic toggle
    if (isBookmarked(careerId)) {
      setBookmarks(bookmarks.filter(id => id !== careerId));
    } else {
      setBookmarks([...bookmarks, careerId]);
    }
   } catch (err) {
      console.error('Bookmark error:', err?.response?.data || err.message);
    }
  };

  const isBookmarked = (id) => bookmarks.includes(id);

  return (
    <div className="career-list">
      {careers.map(career => (
        <div key={career._id} className="career-card">
          <img src={career.imageUrl} alt={career.field} />
          <h3>{career.field}</h3>
          <p>{career.description}</p>
          <button 
            onClick={() => toggleBookmark(career._id)} 
            className={isBookmarked(career._id) ? "bookmarked" : "bookmark"}
          >
            {isBookmarked(career._id) ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default CareerList;
