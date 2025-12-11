import { useState, useEffect } from 'react';

export function UserData() {
  const [usersData, setUsersData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [expandedUser, setExpandedUser] = useState(null); // Track which user is expanded
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        setUsersData(data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); 

  const toggleUserDetails = (userId) => {
    // If the user is already expanded, collapse it. Otherwise, expand this user
    setExpandedUser(expandedUser === userId ? null : userId);
  };

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  function showMainData() {
    const filteredUsers = usersData.filter(user => 
      user.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    if (filteredUsers.length === 0) {
      return (
        <div className="bg-red-400 text-yellow-400 text-center text-4xl p-[2vh] ml-[20vw] w-[60vw] justify-center">
          No users found
        </div>
      );
    }

    return filteredUsers.map(user => (
      <div key={user.id} className="w-[60vw] ml-[20vw] text-lg border-4 my-2 p-3 grid justify-items-center">
        <div className="flex justify-between w-[50%]">
          <div>Name: </div>
          <div>{user.name}</div>
        </div>
        <div className="flex justify-between w-[50%]">
          <div>Email: </div>
          <div>{user.email}</div>
        </div>
        <div className="flex justify-between w-[60%]">
          <div>Company: </div>
          <div>{user.company.name}</div>
        </div>
        <button 
          onClick={() => toggleUserDetails(user.id)} 
          className="bg-blue-500 p-3 rounded-3xl mt-2"
        >
          {expandedUser === user.id ? 'Hide Details' : 'View Details'}
        </button>
        
        {/* Conditionally render additional details */}
        {expandedUser === user.id && (
          <div className="mt-4 p-4 border-t w-full">
            <h3 className="font-bold mb-2">Additional Details:</h3>
            <div className="grid grid-cols-1 gap-2">
              <div className="flex justify-between">
                <div>Phone:</div>
                <div>{user.phone}</div>
              </div>
              <div className="flex justify-between">
                <div>Website:</div>
                <div>{user.website}</div>
              </div>
              <div className="flex justify-between">
                <div>Address:</div>
                <div>{`${user.address.street}, ${user.address.city}`}</div>
              </div>
              <div className="flex justify-between">
                <div>Zip Code: </div>
                <div>{user.address.zipcode}</div>
              </div>
              <div className="flex justify-between">
                <div>Username:</div>
                <div>{user.username}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    ));
  }

  return (
    <>
      <section key="sec1" className="text-center bg-red-400 text-yellow-100 p-4 font-bold mt-[50px]">
        <label htmlFor="searchBar" className="pr-[20px]">Enter Name</label>
        <input 
          type="text" 
          id="searchBar" 
          className="text-center transform hover:scale-[1.1] hover:bg-gray-400 hover:text-red-800 text-gray-700 p-2 border rounded" 
          placeholder="Type to Search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </section>
      <div className="text-left text-xl p-2 bg-pink-300 mb-4">Current Search: {searchValue || "(none)"}</div>
      <div>
        <h1 className="text-center text-2xl font-bold mb-4">Users List</h1>
        {showMainData()}
      </div>
    </>
  );
}

export default UserData;