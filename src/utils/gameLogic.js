
import ANSWERS_RAW from '../data/sets/answers.jsx';
import VALID_GUESSES_RAW from '../data/sets/validGuesses.jsx';

export const MAX_TRIES = 6;
export const WORD_LENGTH = 5;

// парсим строку сырых слов в массив слов длиной по 5 букв
function parseWords(rawWords, wordLength = WORD_LENGTH) {
    return rawWords
        .toUpperCase()
        .split('\n')
        .map(word => word.trim())
        .filter(word => word.length === wordLength);
}

export const ANSWERS_WORDS = parseWords(ANSWERS_RAW);
export const VALID_GUESSES = new Set(parseWords(VALID_GUESSES_RAW));

// выбирает случайное слово для загадывания
export function getRandomWord(words = ANSWERS_WORDS) {
    return words[Math.floor(Math.random() * words.length)];
}

// проверка того, что набранное слово есть в списке допустимых слов
export function isValidGuess(guess, validGuesses = VALID_GUESSES) {
    if (!guess) return false;
    return validGuesses.has(guess.toUpperCase());
}

// оценивание набранного слова побуквенно (выделение серых, жёлтых и зелёных ячеек)
export function evaluateGuess(guess, answer) {

    const normGuess = guess.toUpperCase();
    const normAnswer = answer.toUpperCase();

    const length = normGuess.length;
    const statuses = new Array(length).fill('absent');

    const answerLettersCounts = new Map();
    for (const letter of normAnswer) {
        answerLettersCounts.set(letter, (answerLettersCounts.get(letter) ?? 0) + 1);
    }

    for (let i = 0; i < length; i++) {
        if (normGuess[i] === normAnswer[i]) {
            statuses[i] = 'correct';
            answerLettersCounts.set(normGuess[i], answerLettersCounts.get(normGuess[i]) - 1);
        }
    }

    for (let i = 0; i < length; i++) {
        if (statuses[i] === 'correct') continue;
        const uncheckedChar = answerLettersCounts.get(normGuess[i]) ?? 0;
        if (uncheckedChar > 0) {
            statuses[i] = 'present';
            answerLettersCounts.set(normGuess[i], answerLettersCounts.get(normGuess[i]) - 1);
        }
    }

    return statuses;
}

// проверяем окончание раунда и получаем его статус
export function getGameStatus(guesses, answer, maxTries = MAX_TRIES) {
    if (!guesses.length) return 'playing';
    const lastGuess = guesses[guesses.length - 1].toUpperCase();
    if (lastGuess === answer.toUpperCase()) return 'won';
    if (guesses.length >= maxTries) return 'lost';
    return 'playing';
}