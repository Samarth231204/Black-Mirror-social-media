const profiles = [
    {
        name: "Aman",    
        age: 55,
        city: "Noida",
        isLocked: false
        },
    {
        name: "Samarth",
        age: 21,
        city: "Ambala",
        isLocked: false    
    },
    {
        name: "Tara",
        age: 24,
        city: "Ambala",
        isLocked: false
    },
    {
        name: "Maya",
        age: 54,
        city: "Delhi",
        isLocked: false
    }
]

const hasSwiped = (person1, person2) => {
    return swipes.some((swipe) => swipe.from === person1 &&
    swipe.to === person2);
}

const isMatch = (person1, person2) => {
    return hasSwiped(person1, person2) && hasSwiped(person2, person1);
}


const hoursLocked = 24;

function getHoursLeft(hoursPassed){
    if(hoursPassed > hoursLocked) return 0; 
    return hoursLocked - hoursPassed;
}


function isLocked(hoursPassed){
    if(getHoursLeft(hoursPassed)) return true;
    return false;
}


function getLockMessage(user1, user2, hoursPassed){
    if(isLocked(hoursPassed)){
        return(`${user1} and ${user2} are locked in for ${getHoursLeft(hoursPassed)} more hours`);
    }
    return(`The lock is over. ${user1} and ${user2} can browse again`);
}

function getAvailableProfiles(profiles){
    let result = [];
    for(const profile of profiles){
        if(!profile.isLocked){
            result.push(profile);
        }
    }
    return result;
}

function findProfile(profiles, name){
    for(const profile of profiles){
        if(name === profile.name){
            return profile;
        }
    }
    return null;
}

function lockPerson(name){
    const person = findProfile(profiles, name);
    person.isLocked = true;
}   

const swipes = [];
const swipeYes = (from, to) => {
    if (from === to) {
        return console.log("You can't swipe on yourself");
    }
    const person1 = findProfile(profiles, from);
    const person2 = findProfile(profiles, to);

    if(person1.isLocked|| person2.isLocked){
        return console.log("Swipe not allowed: someone is locked");
    }
    swipes.push({from, to});
    if(isMatch(from, to)){
        lockPerson(from);
        lockPerson(to);
        console.log("It's a match!");
        console.log(getLockMessage(from, to, 0))
    }
}

swipeYes("Samarth", "Tara");   
swipeYes("Aman", "Maya");      
swipeYes("Tara", "Samarth");   
swipeYes("Samarth", "Maya");   
swipeYes("Aman", "Aman");      
console.log(getAvailableProfiles(profiles).map((profile) => profile.name));