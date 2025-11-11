import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [name, setName] = useState("");
  const [email, setEmail]= useState("");
  const [users, setUsers] = useState([])
  const [editIndex, setEditIndex] = useState(null);

  // load data from local Storage
  useEffect(() => {
     const saved = JSON.parse(localStorage.getItem("users")) || [];
     setUsers(saved);
  }, []);

     // save data to local storage

     useEffect(() => {
      localStorage.setItem("users", JSON.stringify(users));
     }, [users]);


    // handle add and update

    const handleSubmit = (e) => {
      e.preventDefault();

      if(!name || !email) return alert("Please fill all fields!");
      const newUser = {name, email};

      if(editIndex !==null) {
        const updated = [...users];
        updated[editIndex] = newUser;
        setUsers(updated);
        setEditIndex(null);
      }
      else {
        setUsers([...users,newUser]);
      }
      setName("")
      setEmail("");
    };

    // handle edit

    const handleEdit = (index) => {
      setEditIndex(index);
      setName(users[index].name);
      setEmail(users[index].email);
    };

    // handle delete

    const handleDelete = (index) => {
      if (window.confirm("Are you sure you want to delete this user?")) {
        const filtered = users.filter((_,i) => i !== index);
        setUsers(filtered);
      }
    };

  return (
    <div style={{ textAlign:"center",  marginTop:"50px", backgroundColor:"cyan", padding:"15px"}}  >
      <h1> Data keeper CRUD App with LocalStorage</h1>
      
      <form  onSubmit={handleSubmit} style={{marginBottom :"20px"}}  >
      <input 
       type="text" 
      placeholder="Enter name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      style={{marginRight:"10px", padding:"6px"}}
      />

      <input 
       type="text" 
       placeholder="Enter email"
       value={email}
       onChange={(e) => setEmail(e.target.value)}
       style={{marginRight: "10px", padding: "6px"}}
       />

       <button  type='submit' style={{padding:"6px 12px"}}>
          {editIndex !== null ? "Update":"Add"}
       </button>
      </form>

      {/* Users Table */}

      {users.length ===0 ? (
        <p>No users found. Add one above </p>
      ) : (

        <table 
        border="1"
        cellPadding="10"
        style={{
          margin:"0 auto",
          borderCollapse:"collapse",
          width:"70%",
        }}
        >

          <thead>
            <tr style={{ backgroundColor:"#f2f2f2"}} >
             <th>SL NO</th>
             <th>Name</th>
             <th>Email</th>
             <th>Actions</th>
            </tr>
          </thead>
            
            <tbody>
              {users.map((users,index) => (
                  <tr key={index}>
                   <td>{index+1}</td>
                   <td>{users.name}</td>
                   <td>{users.email}</td> 
                   <td>
                    <button onClick={() => handleEdit(index)}> Edit</button>
                    <button
                    onClick={() => handleDelete(index)}
                    style={{ marginLeft:"10px"}}
                    > Delete </button>
                   </td>
                  </tr>

              ))}
            </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
