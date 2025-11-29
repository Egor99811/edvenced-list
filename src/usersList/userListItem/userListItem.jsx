import './userListItem.css'

export function UserListItem({ user }) {
    return (
        <li className='user-list__item'>
            <div className='user-list__name'>{user.name}</div>
            <div className='user-list__profession'>{user.profession}</div>    
        </li>
    )
}