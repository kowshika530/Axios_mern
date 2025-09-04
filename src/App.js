import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Users from './components/Users';
import Todo from './components/Todo';
function App() { 
  return (
    <>
    <h2>Users list</h2>
   <Users />
   <hr />
    <h2>Todos list</h2>
     <Todo />
   <hr />

    </>
  );
}
export default App;