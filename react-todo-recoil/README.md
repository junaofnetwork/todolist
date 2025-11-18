# React Todo List with Recoil

This is a simple task management application (To-do List) built with React and Recoil for global state management. The application allows users to add, list, filter, and remove tasks efficiently.

## Features

- Add new tasks
- List all tasks
- Filter tasks by status (All, Completed, Pending)
- Remove tasks
- Mark tasks as completed

## Project Structure

```
react-todo-recoil
├── package.json
├── tsconfig.json
├── public
│   └── index.html
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── styles
│   │   └── globals.css
│   ├── components
│   │   ├── Header.tsx
│   │   ├── AddTask.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskItem.tsx
│   │   └── Filter.tsx
│   ├── atoms
│   │   └── tasksAtom.ts
│   ├── selectors
│   │   ├── filteredTasksSelector.ts
│   │   └── taskCountsSelector.ts
│   ├── hooks
│   │   └── useLocalStorage.ts
│   ├── types
│   │   └── task.ts
│   └── utils
│       └── uuid.ts
└── README.md
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd react-todo-recoil
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Technologies Used

- React
- Recoil
- TypeScript
- CSS

## Contributing

Feel free to submit issues or pull requests for any improvements or features you would like to see!