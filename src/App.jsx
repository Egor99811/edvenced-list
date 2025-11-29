import { useEffect, useState } from 'react'
import './App.css'
import { CreateUser } from './createUser/createUser'
import { Filters } from './filters/filters'
import { UsersList } from './usersList/usersList'

const usersList = [ 
    { id: 1, name: 'Creola Katherine Johnson', profession: 'Mathematician' }, 
    { id: 2, name: 'Mario José Molina-Pasquel Henríquez', profession: 'Chemist'}, 
    { id: 3, name: 'Mohammad Abdus Salam', profession: 'Physicist'}, 
    { id: 4, name: 'Percy Lavon Julian', profession: 'Chemist' }, 
    { id: 5, name: 'Katherine Johnson', profession: 'Programmer' }, 
    { id: 6, name: 'Jane Johnson', profession: 'Astronaut' }, 
    { id: 7, name: 'Cael Thas', profession: 'Manager' }
]

const usersList2 = [
  { id: 1, name: 'Creola Katherine Johnson', profession: 'Mathematician', age: 58 }, 
  { id: 2, name: 'Mario José Molina-Pasquel Henríquez', profession: 'Chemist', age: 32}, 
]

function App() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState({ type: 'profession', value: 'all'});

  useEffect(() => {
    setUsers(usersList);
  }, []);

  return (
    <>
      <header>Список пользователей</header>
      <CreateUser setUsers={setUsers}/>
      <Filters users={users} setFilter={setFilter}/>
      <UsersList users={users} filter={filter}/>
    </>
  )
}

export default App
