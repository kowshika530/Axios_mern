import Button from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';
function Users() {
  const [users, setUsers] = useState([]);
  // to add
  const [newName, setnewName] = useState("");
  const [newAge, setnewAge] = useState("");
  const [newCity, setnewCity] = useState("");
  // to edit 
  const [editId, setEditId] = useState(null);
  useEffect(() => {
    fetch('http://localhost:3001/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);
  function addUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();

    if (name && age && city) {
      fetch('http://localhost:3001/users', {
        method: "POST",
        body: JSON.stringify({ name, age, city }),
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, data]);
          alert("User added successfully");
          setnewName("");
          setnewAge("");
          setnewCity("");
        });
    }
  }

  // fill form for editing
  function startEdit(user) {
    setEditId(user.id);
    setnewName(user.name || "");
    setnewAge(user.age || "");
    setnewCity(user.city || "");
  }

  // update user
  function updateUser() {
    const name = newName.trim();
    const age = newAge;
    const city = newCity.trim();

    if (!editId || !name || !age || !city) return;
    

    fetch(`http://localhost:3001/users/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ name, age, city }),
    })
      .then((response) => response.json())
      .then((updated) => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editId
              ? { ...u, name, age, city }
              : u
          )
        );
        alert("User updated successfully!");
        cancelEdit();
      })
      .catch(() => alert("Update failed!!"));
  }
  // cancel edit mode
  function cancelEdit() {
    setEditId(null);
    setnewName("");
    setnewAge("");
    setnewCity("");
  }
  // delete user
  function deleteUser(id) {
    if (!window.confirm("Do you want to delete?")) return;

    fetch(`http://localhost:3001/users/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
        alert("User Deleted successfully!");
      })
      .catch(() => alert("Deletion failed!"));
  }
  return (
    <div>
      <table className='table'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) =>
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>{user.city}</td>
              <td>
                <Button variant='warning' onClick={() => startEdit(user)}>Edit</Button>{' '}
                <Button variant='danger' onClick={() => deleteUser(user.id)}>Delete</Button>
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>
              <input type='text' placeholder='Enter Name'
                value={newName}
                onChange={(e) => setnewName(e.target.value)}
              />
            </td>
            <td>
              <input type='number' placeholder='Enter Age'
                value={newAge}
                onChange={(e) => setnewAge(e.target.value)}
              />
            </td>
            <td>
              <input type='text' placeholder='Enter City'
                value={newCity}
                onChange={(e) => setnewCity(e.target.value)}
              />
            </td>
            <td>
              {editId ? (
                <>
                  <Button variant='success' onClick={updateUser}>Update user</Button>
                  <Button variant='danger' onClick={cancelEdit}>Cancel</Button>
                </>
              ) : (
                <Button variant='success' onClick={addUser}>Add User</Button>
              )}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
export default Users;
