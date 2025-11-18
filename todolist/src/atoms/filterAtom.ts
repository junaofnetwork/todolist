import { atom } from 'recoil';

export type Filter = 'all' | 'completed' | 'pending';

export const filterAtom = atom<Filter>({
    key: 'filterAtom',
    default: 'all',
});