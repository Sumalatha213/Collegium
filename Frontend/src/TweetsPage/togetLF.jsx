
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './togetLF.css';

export const ToGetLF = () => {
  const [users, setUsers] = useState([]);

  // useEffect(() => {
  //   // Fetch users from the backend API




  //   axios.get('http://localhost:9001/LF/togetLF')
  //     .then((response) => {
  //       setUsers(response.data); // Assuming response.data contains the users array
  //       console.log(users);
        
  //     })
  //     .catch((error) => {
  //       console.error("There was an error fetching the data!", error);
  //     });
  // }, []);


  const fetchUsers = (filterType) => {
    let url = 'http://localhost:9001/LF/togetLF';
    if (filterType) {
      url += `?type=${filterType}`; // Append query parameter for filtering
    }

    axios.get(url)
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error('There was an error fetching the data!', error);
      });
  };

  // Fetch all users on initial render
  // useEffect(() => {
  //   fetchUsers(); // Fetch all data by default
  // }, []);



  return (
    <div>
      <h1>LF Data</h1>



      <div className="button-group">
       <button onClick={() => fetchUsers()} className="form-button" >Show All</button>
       <button onClick={() => fetchUsers('lost')} className="form-button" >Lost Items</button>
       <button onClick={() => fetchUsers('found')} className="form-button" >Found Items</button>
       </div>

      <div className='group_cards' >
        {users.length > 0 ? (
          users.map(user => (
            
              
              <div className='individual_cards' > 
                <strong>Name:</strong> {user.name} <br />
                {/* Display the uploaded image if available */}
                {user.photo ? (
                  <img src={`http://localhost:9001${user.photo}`} alt="User" className='image'/>                
                ) : (
                  <div>No image available</div>
                )}
              </div>
            
          ))
        ) : (
          <div style={{ textAlign: 'center' }}>
            <h1>No data available</h1>
          </div>
        )}
      </div>
    </div>
  );
};


