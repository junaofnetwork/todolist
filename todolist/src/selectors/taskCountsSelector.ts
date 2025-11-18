import { selector } from 'recoil';
import tasksAtom from '../atoms/tasksAtom';

const taskCountsSelector = selector({
  key: 'taskCountsSelector',
  get: ({ get }) => {
    const tasks = get(tasksAtom);
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
    };
  },
});

export default taskCountsSelector;