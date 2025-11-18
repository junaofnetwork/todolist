import React from 'react';
import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';
import type { Task } from '../types/task';

interface TaskItemProps {
    task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
    const setTasks = useSetRecoilState(tasksAtom);

    const handleToggle = () => {
        setTasks(prevTasks =>
            prevTasks.map(t =>
                t.id === task.id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const handleDelete = () => {
        setTasks(prevTasks => prevTasks.filter(t => t.id !== task.id));
    };

    return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
            <label>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={handleToggle}
                />
                {task.text}
            </label>
            <span>{task.text}</span>
            <button onClick={handleDelete} className="delete-btn">
                Delete
            </button>
        </li>
    );
};

export default TaskItem;