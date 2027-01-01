import { getLockMessage } from "./lock.js";
import { findProfile, getAvailableProfiles, lockPerson } from "./profiles.js";
import { addSwipe, isMatch } from "./swipes.js";

function swipeYes(from, to) {
    if (from === to) {
        throw new Error ("You can't swipe on yourself");
    }

    const person1 = findProfile(from);
    const person2 = findProfile(to);

    if (person1.isLocked || person2.isLocked) {
        throw new Error("someone is locked");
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
const swipes = [
    { from:"Samarth", to:"Tara"},
    { from:"Aman", to:"Maya"},
    { from:"Tara", to:"Samarth"},
    { from:"Samarth", to:"Maya"},
    { from:"Aman", to:"Aman"}

];
for(const swipe of swipes){
    try{
        swipeYes(swipe.from, swipe.to)
    }
    catch(error){
        console.log(`Swipe not allowed: ${error.message}`)
    }
}
console.log(getAvailableProfiles().map((profile) => profile.name));