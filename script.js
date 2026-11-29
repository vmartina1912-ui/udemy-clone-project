
// =====================================
// 1. SEARCH FUNCTIONALITY
// =====================================

const searchInput = document.getElementById("searchInput");

const courseCards = document.querySelectorAll(".course-card");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    courseCards.forEach(function (card) {

        const courseName = card.querySelector("h3")
            .textContent.toLowerCase();

        const instructorName = card.querySelector(".instructor")
            .textContent.toLowerCase();

        if (
            courseName.includes(searchValue) ||
            instructorName.includes(searchValue)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// =====================================
// 2. ADD RECOMMENDED TOPICS
// =====================================

const topicInput = document.getElementById("topicInput");

const addTopicBtn = document.getElementById("addTopicBtn");

const topicContainer = document.getElementById("topicContainer");


function addTopic() {

    const topicName = topicInput.value.trim();

    if (topicName === "") {
        alert("Please enter a topic!");
        return;
    }

    // Check for duplicate topics
    const existingTopics = Array.from(
        topicContainer.querySelectorAll(".topic")
    );

    const topicExists = existingTopics.some(function (topic) {
        return topic.textContent.toLowerCase() ===
            topicName.toLowerCase();
    });

    if (topicExists) {
        alert("This topic already exists!");
        return;
    }

    // Create a new button
    const newTopic = document.createElement("button");

    newTopic.classList.add("topic");

    newTopic.textContent = topicName;

    // Add topic to the container
    topicContainer.appendChild(newTopic);

    // Clear input
    topicInput.value = "";

}


// Add topic on button click
addTopicBtn.addEventListener("click", addTopic);


// Add topic when pressing Enter
topicInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTopic();
    }

});


// =====================================
// 3. MOBILE MENU TOGGLE
// =====================================

const menuToggle = document.getElementById("menuToggle");

const menuBar = document.querySelector(".menu-bar");

menuToggle.addEventListener("click", function () {

    menuBar.classList.toggle("active");

});


// =====================================
// 4. EXPLORE COURSES BUTTON
// =====================================

function scrollToCourses() {

    document.getElementById("recommended")
        .scrollIntoView({
            behavior: "smooth"
        });

}
