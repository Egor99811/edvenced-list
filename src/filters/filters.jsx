import { useEffect, useRef, useState } from 'react';
import './filters.css'

export function Filters({users, setFilter}) {
    const filter = useRef(null);
    const [selectedFilterType, setSelectedFilterType] = useState('profession');
    const [filterTypes, setFilterTypes] = useState([]);
    const [filterOptions, setFilterOptions] = useState({});

    useEffect(() => {
        if(users.length === 0) return;
        const filterTypes = Object.keys(users[0]).filter(key => key !== 'id');
        const options = {};
        filterTypes.forEach(type => options[type] = [...new Set(users.map(user => user[type]))]);
        setFilterTypes(filterTypes);
        setFilterOptions(options);
    }, [users])

    const handleResetFilter = () => setFilter({ type: selectedFilterType, value:'all'});
    const handleSelectFilter = () => setFilter({ type: selectedFilterType, value: filter.current.value});
    const handleSelectFilterType = (event) => setSelectedFilterType(event.target.value);

    return (
        <div className="filters">
            <div className='filters__container'>
                Фильтр по профессии
                <div className='filters__sub-container'>
                    <div className='filter'>Показать только химиков</div>
                    <button className='filters__button' onClick={handleResetFilter}>Сбросить фильтр</button>
                </div>
            </div>
            <div className='filters__container'>
                Все профессии
                <div className='filters__sub-container'>
                    <select className='filters__select' ref={filter} defaultValue={'all'}>
                        <option value='all'>All</option>
                        {filterOptions[selectedFilterType]?.map(option => <option value={option}>{option}</option>)}
                    </select>
                </div>
            </div>
            <div className='filters__container'>
                Сортировка
                <div className='filters__sub-container'>
                    <select className='filters__select' onChange={handleSelectFilterType} defaultValue={'profession'}>
                        {filterTypes?.map(type => <option value={type}>{type}</option>)}
                    </select>
                    <button className='filters__button' onClick={handleSelectFilter}>Сортировать</button>
                </div>
            </div>
        </div>
    )
}