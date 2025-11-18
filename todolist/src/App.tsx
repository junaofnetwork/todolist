import React from 'react';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './App.css';

const App: React.FC = () => {
    return (
        <div className="container">
            <Header />
            <AddTask />
            <Filter />
            <TaskList />
        </div>
    );
};

export default App;