import { getLockMessage } from "./lock.js";
import { findProfile, getAvailableProfiles, lockPerson } from "./profiles.js";
import { addSwipe, isMatch } from "./swipes.js";

function swipeYes(from, to) {
    if (from === to) {
        return console.log("You can't swipe on yourself");
    }

    const person1 = findProfile(from);
    const person2 = findProfile(to);

    if (person1.isLocked || person2.isLocked) {
        return console.log("Swipe not allowed: someone is locked");
    }

    addSwipe(from, to);

    if (isMatch(from, to)) {
        lockPerson(from);
        lockPerson(to);
        console.log("It's a match!");
        console.log(getLockMessage(from, to, 0));
    }
}

// Demo
swipeYes("Samarth", "Tara");
swipeYes("Aman", "Maya");
swipeYes("Tara", "Samarth");
swipeYes("Samarth", "Maya");
swipeYes("Aman", "Aman");
console.log(getAvailableProfiles().map((profile) => profile.name));