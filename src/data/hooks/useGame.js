import {LocalStorageService} from "../../services/LocalStorage.jsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getRandomWord, isValidGuess, WORD_LENGTH} from "../../utils/gameLogic.js";
import {useEffect, useState} from "react";

// функция создания новой игры (новая загадка и пустой массив догадок)
const createNewGame = () => {
    const answer = getRandomWord();
    const guesses = [];
    return {answer, guesses};
}

// если в LocalStorage что-то есть, то восстанавливаем
// если там пусто, то начинаем новую игру и сохраняем
export const useGame = () => {
    return useQuery({
        queryKey: ['game'],
        queryFn: () => {
            const items = LocalStorageService.getItems();
            if (!items) {
                const newItems = createNewGame();
                LocalStorageService.saveItems(newItems);
                return newItems;
            }
            return items;
        }
    })
}

// сохраняем слово-догадку, при этом храним слово-загадку
export const useSaveItem = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (guess) => {
            const items = LocalStorageService.getItems();

            const updatedSavedItems = {
                answer: items.answer,
                guesses: items.guesses.concat([guess])
            };

            LocalStorageService.saveItems(updatedSavedItems);
        },
        onSuccess: () => {
            client.invalidateQueries(['game']);
        }
    });
}

// хук для очистки локального хранилища
export const useResetGame = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: () => {
            LocalStorageService.clearItems();
        },
        onSuccess: () => {
            client.invalidateQueries(['game']);
        }
    })
}

// хук для прослушивания клавиатуры и ввода новых букв
export const useNewGuessInput = ( isPlaying, onSubmit ) => {

    const [guess, setGuess] = useState('');

    useEffect(() => {

            const letters = [...'QWERTYUIOPASDFGHJKLZXCVBNM'];

            const onKeyDown = (event) => {

                if (!isPlaying) {
                    return;
                }

                if (event.key === "Enter") {

                    if (guess.length !== WORD_LENGTH) {
                        alert('В слове должно быть 5 букв')
                        return;
                    }
                    if (!isValidGuess(guess)) {
                        alert('Такого слова нет в словаре')
                        return;
                    }
                    onSubmit(guess);
                    setGuess('');
                    return;

                }

                if (event.key === 'Backspace') {

                    const savedGuess = guess.slice(0, -1);
                    setGuess(savedGuess);
                    return;

                }

                const letter = event.key.toUpperCase();

                if (letters.includes(letter) && guess.length < WORD_LENGTH) {

                    const savedGuess = guess.concat(letter);
                    setGuess(savedGuess);

                }
            };

            window.addEventListener('keydown', onKeyDown);

            return () => {
                window.removeEventListener('keydown', onKeyDown);
            }

        },
        [guess, isPlaying, onSubmit]
    );

    return (guess);

}