import React from 'react';
import { useRecoilState } from 'recoil';
import { filterAtom } from '../atoms/filterAtom';


const Filter: React.FC = () => {
    const [filter, setFilter] = useRecoilState(filterAtom);

    return (
        <div className="filter-buttons">
            <button
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bold' : 'normal'}
            >
                All Tasks
            </button>
            <button
                onClick={() => setFilter('completed')}
                className={filter === 'completed' ? 'bold' : 'normal'}
            >
                Completed
            </button>
            <button
                onClick={() => setFilter('pending')}
                className={filter === 'pending' ? 'bold' : 'normal'}
            >
                Pending
            </button>
        </div>
    );
};

export default Filter;