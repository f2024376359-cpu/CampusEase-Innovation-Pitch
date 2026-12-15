

const tabs = document.querySelectorAll(".tab");
const content = document.getElementById("tab-content");

const innovations = {

    incremental: {
        title: "Incremental Innovation",
        description: "Small improvements to existing campus services, such as improving campus maps and making university information easier to access.",
        reason: "CampusEase can continuously improve existing campus information services."
    },

    radical: {
        title: "Radical Innovation",
        description: "Introducing a completely new product, technology or business model that transforms an industry.",
        reason: "CampusEase is not claiming to introduce a completely new technology."
    },

    disruptive: {
        title: "Disruptive Innovation",
        description: "Creating a simpler and more accessible alternative that challenges traditional solutions.",
        reason: "CampusEase could become an alternative to scattered campus information systems."
    },

    architectural: {
        title: "Architectural Innovation",
        description: "Combining existing technologies and resources in a new way to create a better solution.",
        reason: "CampusEase combines campus maps, schedules, facilities and university information into one integrated platform."
    }
};

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(item => item.classList.remove("active"));

        tab.classList.add("active");

        const selected = innovations[tab.dataset.tab];

        content.innerHTML = `
            <h3>${selected.title}</h3>

            <p>${selected.description}</p>

            <div class="selected-label">
                OUR INNOVATION JUSTIFICATION
            </div>

            <p style="margin-top:15px;">
                <strong>Why this type?</strong>
                ${selected.reason}
            </p>
        `;
    });

});


// WAITLIST FORM

const form = document.getElementById("waitlist-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const university = document.getElementById("university").value.trim();

    const message = document.getElementById("form-message");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !university) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "#ff7777";
        return;
    }

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "#ff7777";
        return;
    }

    message.textContent =
        "Thank you, " + name + "! Your demo signup is successful.";

    message.style.color = "#50edb4";

    form.reset();
});
