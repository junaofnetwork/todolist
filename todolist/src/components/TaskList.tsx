import React from 'react';
import { useRecoilValue } from 'recoil';
import { filteredTasksSelector } from '../selectors/filteredTasksSelector';
import TaskItem from './TaskItem';

const TaskList: React.FC = () => {
    const tasks = useRecoilValue(filteredTasksSelector);

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <p>No tasks yet!</p>
            ) : (
                <ul>
                    {tasks.map(task => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TaskList;