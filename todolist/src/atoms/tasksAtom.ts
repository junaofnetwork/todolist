import { atom } from 'recoil';
import type { Task } from '../types/task';

export const tasksAtom = atom<Task[]>({
    key: 'tasksAtom',
    default: [],
});