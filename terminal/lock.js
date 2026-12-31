const LOCK_HOURS = 24;

function getHoursLeft(hoursPassed) {
    return Math.max(LOCK_HOURS - hoursPassed, 0);
}

export function getLockMessage(name1, name2, hoursPassed) {
    const hoursLeft = getHoursLeft(hoursPassed);

    if (hoursLeft > 0) {
        return `${name1} and ${name2} are locked in for ${hoursLeft} more hours`;
    }
    return `The lock is over. ${name1} and ${name2} can browse again`;
}