import React, { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';
import { generateUUID } from '../utils/uuid';

const AddTask: React.FC = () => {
    const [input, setInput] = useState('');
    const setTasks = useSetRecoilState(tasksAtom);

    const handleAddTask = () => {
        if (input.trim() === '') return;

        setTasks(prevTasks => [
            ...prevTasks,
            { id: generateUUID(), text: input, completed: false }
        ]);
        setInput('');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    return (
        <div className="add-task">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a new task..."
            />
            <button onClick={handleAddTask}>Add Task</button>
        </div>
    );
};

export default AddTask;