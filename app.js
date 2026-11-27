const filter = document.querySelector("#status-filter");
const list = document.querySelector("#patient-list");
const errorMessage = document.querySelector("#error-message");

let xmlDocument;

async function loadRegistry() {
    try {
        const response = await fetch("patients.xml");

        if (!response.ok) {
            throw new Error("Could not load patients.xml");
        }

        const xmlText = await response.text();

        // TODO 3: Parse XML using DOMParser
        const parser = new DOMParser();

        xmlDocument = parser.parseFromString(
            xmlText,
            "application/xml"
        );

        // TODO 4: Detect malformed XML
        const parseError = xmlDocument.querySelector("parsererror");

        if (parseError) {
            errorMessage.hidden = false;
            errorMessage.textContent =
                "XML error: " + parseError.textContent;

            list.replaceChildren();
            return;
        }

        errorMessage.hidden = true;

        renderPatients();

    } catch (error) {
        errorMessage.hidden = false;
        errorMessage.textContent = "Error: " + error.message;

        list.replaceChildren();
    }
}

function renderPatients() {
    list.replaceChildren();

    // TODO 5: Select all patient elements
    const patients = xmlDocument.querySelectorAll("patient");

    patients.forEach((patient) => {
        const status = patient.getAttribute("status");

        // TODO 6: Filter patients by status
        if (filter.value !== "all" && status !== filter.value) {
            return;
        }

        const card = document.createElement("article");
        card.className = "patient-card";
        card.dataset.status = status;

        const name = document.createElement("h3");

        // TODO 7: Display patient name safely
        name.textContent =
            patient.querySelector("name").textContent;

        const details = document.createElement("p");

        const ward = patient.querySelector("ward").textContent;
        const condition = patient.querySelector("condition").textContent;

        details.textContent = `${ward}: ${condition}`;

        const observation = patient.querySelector("observation");

        const reading = document.createElement("p");

        reading.textContent =
            `${observation.getAttribute("code")}: ` +
            `${observation.textContent} ` +
            `${observation.getAttribute("unit")}`;

        const statusText = document.createElement("span");
        statusText.className = "status";
        statusText.textContent = status;

        card.append(name, details, reading, statusText);

        list.append(card);
    });
}

filter.addEventListener("change", renderPatients);

loadRegistry();