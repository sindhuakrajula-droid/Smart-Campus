

function displayComplaints() {
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    let history = document.getElementById("complaintHistory");
    let admin = document.getElementById("adminComplaints");

    history.innerHTML = "";
    admin.innerHTML = "";

    if (complaints.length === 0) {
        history.innerHTML = "No complaints submitted yet.";
        admin.innerHTML = "No complaints available.";
        return;
    }

    complaints.forEach(function(item, index) {

        history.innerHTML += `
            <div>
                <h3>Complaint ${index + 1}</h3>
                <p>Name: ${item.name}</p>
                <p>Complaint: ${item.complaint}</p>
                <p>Status: ${item.status}</p>
            </div>
        `;

        admin.innerHTML += `
            <div>
                <h3>Complaint ${index + 1}</h3>
                <p>Name: ${item.name}</p>
                <p>Complaint: ${item.complaint}</p>
                <p>Current Status: ${item.status}</p>

                <select id="status${index}">
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>

                <button onclick="updateStatus(${index})">
                    Update Status
                </button>
            </div>
        `;

        document.getElementById("status" + index).value = item.status;
    });
}

function updateStatus(index) {
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    let newStatus = document.getElementById("status" + index).value;

    complaints[index].status = newStatus;

    localStorage.setItem("complaints", JSON.stringify(complaints));

    alert("Status updated successfully!");

    displayComplaints();
}

function submitComplaint() {
    let name = document.getElementById("student").value.trim();
    let complaint = document.getElementById("complaint").value.trim();

    if (name === "" || complaint === "") {
        alert("Please fill all details!");
        return;
    }

    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    complaints.push({
        name: name,
        complaint: complaint,
        status: "Pending"
    });

    localStorage.setItem("complaints", JSON.stringify(complaints));

    document.getElementById("result").innerHTML =
        "Complaint submitted successfully!";

    document.getElementById("student").value = "";
    document.getElementById("complaint").value = "";

    displayComplaints();
}

function askBot() {
    let question = document.getElementById("question").value.toLowerCase();
    let answer = "";

    if (question.includes("fee")) {
        answer = "Please contact the college accounts department.";
    } else if (question.includes("exam")) {
        answer = "Please check the examination section for exam updates.";
    } else if (question.includes("library")) {
        answer = "The library provides books and study materials.";
    } else if (question.includes("holiday")) {
        answer = "Please check college announcements.";
    } else if (question.includes("timing")) {
        answer = "Please contact your college office.";
    } else {
        answer = "Please contact the college helpdesk.";
    }

    document.getElementById("answer").innerHTML = answer;
}

displayComplaints();