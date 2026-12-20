const WORDLE_STORAGE_KEY = 'WORDLE_GAME_STATE';

export const LocalStorageService = {

    getItems: () => {
        let parsedItems;
        const rawItems = localStorage.getItem(WORDLE_STORAGE_KEY);

        if (!rawItems) {
            parsedItems = null;
        } else {
            parsedItems = JSON.parse(rawItems);
        }

        return parsedItems;
    },

    saveItems: (items) => {
        localStorage.setItem(WORDLE_STORAGE_KEY, JSON.stringify(items));
    },

    clearItems: () => {
        localStorage.removeItem(WORDLE_STORAGE_KEY);
    }

}