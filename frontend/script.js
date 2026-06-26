let notifications = [];

const CATEGORY_WEIGHT = {
    placement: 3,
    result: 2,
    event: 1
};

// Add Notification
function addNotification() {

    const title = document.getElementById("title").value.trim();
    const category = document.getElementById("category").value;

    if (title === "") {
        alert("Enter notification title");
        return;
    }

    notifications.push({

        id: Date.now(),

        title,

        category,

        read: false,

        createdAt: Date.now()

    });

    document.getElementById("title").value = "";

    render();
}

// Calculate Score
function getScore(notification) {

    return CATEGORY_WEIGHT[notification.category] * 1000000000000 +

        notification.createdAt;

}

// Render Everything
function render() {

    renderPriority();

    renderAll();

    renderStats();

}

// Priority Inbox
function renderPriority() {

    const unread = notifications.filter(n => !n.read);

    unread.sort((a, b) => getScore(b) - getScore(a));

    const top = unread.slice(0, 10);

    let html = "";

    top.forEach((n, index) => {

        html += `

        <div class="notification">

            <h3>${index + 1}. ${n.title}</h3>

            <p>

            Category :
            <b>${n.category}</b>

            </p>

            <small>

            ${new Date(n.createdAt).toLocaleString()}

            </small>

        </div>

        <hr>

        `;

    });

    if (top.length === 0) {

        html = "<p>No unread notifications.</p>";

    }

    document.getElementById("priorityList").innerHTML = html;

}

// All Notifications
function renderAll() {

    let html = "";

    notifications.forEach((n) => {

        html += `

        <div class="notification">

        <h3>${n.title}</h3>

        <p>

        Category :

        <b>${n.category}</b>

        </p>

        <p>

        Status :

        <b>${n.read ? "Read" : "Unread"}</b>

        </p>

        <button onclick="toggleRead(${n.id})">

        ${n.read ? "Mark Unread" : "Mark Read"}

        </button>

        <button onclick="deleteNotification(${n.id})">

        Delete

        </button>

        </div>

        <hr>

        `;

    });

    if (notifications.length === 0) {

        html = "<p>No notifications added.</p>";

    }

    document.getElementById("allNotifications").innerHTML = html;

}

// Toggle Read
function toggleRead(id) {

    notifications = notifications.map(n => {

        if (n.id === id) {

            n.read = !n.read;

        }

        return n;

    });

    render();

}

// Delete Notification
function deleteNotification(id) {

    notifications = notifications.filter(n => n.id !== id);

    render();

}

// Statistics
function renderStats() {

    document.getElementById("total").innerText =
        notifications.length;

    document.getElementById("unread").innerText =
        notifications.filter(n => !n.read).length;

    document.getElementById("priorityCount").innerText =
        Math.min(
            notifications.filter(n => !n.read).length,
            10
        );

}

// Demo Notifications
notifications.push(
    {
        id: 1,
        title: "Google Placement Drive",
        category: "placement",
        read: false,
        createdAt: Date.now() - 5000
    },
    {
        id: 2,
        title: "Semester Result Published",
        category: "result",
        read: false,
        createdAt: Date.now() - 10000
    },
    {
        id: 3,
        title: "College Fest",
        category: "event",
        read: false,
        createdAt: Date.now() - 20000
    }
);

render();