import Button from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';
function Todo() {
  //create a state 
  const[users, setUsers]=useState([]);
  //create a use effect 
  useEffect( () => {
    fetch('https://jsonplaceholder.typicode.com/todos')
    .then((response)=> response.json())
    .then((data) => setUsers(data))
  },[]
  )
  return (
   <table className='table'>
    <thead>
      <tr>
        <th>
           UserID
        </th>
         <th>
          Id
        </th>
         <th>
          Tittle
        </th>
        <th>
          Completed
        </th>
        <th>
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      {users.map((a)=>
       <tr key={a.userId}>
        <td>
          {a.userId}
        </td>
         <td>
          {a.id}
        </td>
         <td>
          {a.title}
        </td>
         <td>
          {String(a.completed)}
        </td>
        <td>
          <Button variant='warning'>
            Edit
          </Button>
          <Button variant='danger'>
            Delete
          </Button>
        </td>
      </tr>
      )}
    </tbody>
   </table>
  );
}
export default Todo;