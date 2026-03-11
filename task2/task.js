export function countDifferentLetters(sentence) {
    /*Parameters:
    - `sentence`: It is a string represents the sentence to analyse.

    Returns:
    - Only a single number is the return value. It shows how many different
    letters can be found in the sentence (case insensitive, only letters a-z).*/

    let counting = sentence.length;
    let onlyLetters = sentence.toLowerCase().replace(/[^a-z]/g, '');

    return counting;
}