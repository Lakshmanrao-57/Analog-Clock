// Get clock hands
const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand = document.querySelector(".seconds");

function updateClock() {
    const now = new Date();

    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    // Convert time to degrees
    const secondsDeg = seconds * 6; 
    const minutesDeg = minutes * 6 + seconds * 0.1;
    const hoursDeg = (hours % 12) * 30 + minutes * 0.5;

    // Rotate hands
    secondHand.style.transform = `translateX(-50%) rotate(${secondsDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minutesDeg}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${hoursDeg}deg)`;
}

// Run clock every second
setInterval(updateClock, 1000);

// Initial call (so it doesn't wait 1 second)
updateClock();
