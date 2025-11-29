import './usersList.css'
import { UserListItem } from './userListItem/userListItem'

export function UsersList({users, filter}) {
    return (
        <ul className="users-list">
            <div className='users-list__title'>Список пользователей</div>
            {
                filter.value === 'all' ?
                users.map(user => <UserListItem key={user.id} user={user} />) :
                users.filter(user => user[filter.type] == filter.value ).map(user => <UserListItem key={user.id} user={user} />)
            }
        </ul>
    )
}