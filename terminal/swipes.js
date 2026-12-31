const swipes = [];

export function addSwipe(from, to) {
    swipes.push({ from, to });
}

function hasSwiped(from, to) {
    return swipes.some((swipe) => swipe.from === from && swipe.to === to);
}

export function isMatch(name1, name2) {
    return hasSwiped(name1, name2) && hasSwiped(name2, name1);
}