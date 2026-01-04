import { describe, it, expect } from 'vitest';
import taskReducer, { setFilter, setSearchQuery } from './taskSlice';

describe('taskSlice', () => {
    const initialState = {
        items: [],
        status: 'idle',
        error: null,
        filter: 'all',
        searchQuery: '',
    };

    it('should handle initial state', () => {
        expect(taskReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle setFilter', () => {
        const actual = taskReducer(initialState, setFilter('completed'));
        expect(actual.filter).toEqual('completed');
    });

    it('should handle setSearchQuery', () => {
        const actual = taskReducer(initialState, setSearchQuery('meeting'));
        expect(actual.searchQuery).toEqual('meeting');
    });
});
