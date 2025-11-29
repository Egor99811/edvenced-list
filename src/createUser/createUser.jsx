import { useRef } from 'react';
import './createUser.css'

export function CreateUser({setUsers}) {
    const name = useRef(null);
    const profession = useRef(null);

    const handleCreateUser = (e) => {
        e.preventDefault();
        const user = { id: Date.now(), name: name.current.value, profession: profession.current.value };
        setUsers(prevUsers => [...prevUsers, user]);
        name.current.value = '';
        profession.current.value = '';
    }

    return (
        <form className="create-user" onSubmit={handleCreateUser}>
            <div>Создать пользователя</div>
            <div className="create-user__inputs">
                <div className="input-container">
                    <label>Имя</label>
                    <input id="name" 
                        type="text" ref={name} placeholder="name"       
                        className='input-container__input' required
                        minLength={2} maxLength={40}
                        pattern='[A-Za-z]{2,40}'/>
                </div>
                <div className="input-container">
                    <label>Профессия</label>
                    <input id="profession" 
                        type="text" 
                        ref={profession} 
                        placeholder="profession" 
                        className='input-container__input'
                        pattern='[A-Za-z]{5,100}'/>
                </div>
            </div>
            <button className='create-user__button'>Создать</button>
        </form>
    )
}