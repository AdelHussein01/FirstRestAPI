const API_URL = "https://firstrestapi-dzdr.onrender.com/products";
//const API_URL = "http://localhost:8080/products";

// Forms and buttons
const createForm = document.getElementById("createForm");
const findForm = document.getElementById("findForm");
const updateForm = document.getElementById("updateForm");
const deleteForm = document.getElementById("deleteForm");

const getAllButton = document.getElementById("getAllButton");
const resetDatabaseButton = document.getElementById("resetDatabaseButton");

const productList = document.getElementById("productList");

// Hide all previous responses and clear the product list
function hideAllResponses() {
    const responseContainers = document.querySelectorAll(".api-response");

    responseContainers.forEach((container) => {
        container.hidden = true;
    });

    productList.innerHTML =
        '<p class="empty-message">Products will appear here.</p>';
}

// Display API response
function displayResponse(containerId, statusCode, message, data, type) {
    const container = document.getElementById(containerId);

    const statusElement = container.querySelector(".status");
    const resultElement = container.querySelector(".result");

    container.hidden = false;

    const codeBadge = document.createElement("span");
    codeBadge.className = `status-code status-${type}`;
    codeBadge.textContent = statusCode;

    const statusMessage = document.createElement("span");
    statusMessage.className = "status-message";
    statusMessage.textContent = message;

    statusElement.replaceChildren(codeBadge, statusMessage);

    if (data === null || data === undefined) {
        resultElement.textContent = "No response body.";
    } else {
        resultElement.textContent = JSON.stringify(data, null, 4);
    }
}

// Send HTTP request
async function sendRequest(url, options = {}, responseContainerId, successMessage) {
    let response;

    try {
        response = await fetch(url, options);
    } catch (error) {
        displayResponse(
            responseContainerId,
            "N/A",
            "Could not connect to the backend. Make sure the backend is available.",
            null,
            "connection"
        );

        throw error;
    }

    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }
    }

    if (response.ok) {
        displayResponse(
            responseContainerId,
            response.status,
            successMessage,
            data,
            "success"
        );
    } else {
        const errorMessage = data?.message || response.statusText;

        displayResponse(
            responseContainerId,
            response.status,
            errorMessage,
            data,
            "error"
        );
    }

    if (!response.ok) {
        throw new Error(
            data?.message || `Request failed with status ${response.status}`
        );
    }

    return data;
}

// ==========================
// Create Product
// ==========================

createForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    hideAllResponses();

    const name = document.getElementById("createName").value.trim();

    if (!name) {
        return;
    }

    try {
        const product = await sendRequest(
            API_URL,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name })
            },
            "createResponse",
            "Product created successfully"
        );

        if (product) {
            createForm.reset();
        }

    } catch (error) {
        console.error("Create product error:", error);
    }
});

// ==========================
// Find Product by ID
// ==========================

findForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    hideAllResponses();

    const id = document.getElementById("findId").value;

    try {
        await sendRequest(
            `${API_URL}/${id}`,
            {},
            "findResponse",
            "Product retrieved successfully"
        );

    } catch (error) {
        console.error("Find product error:", error);
    }
});

// ==========================
// Update Product
// ==========================

updateForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    hideAllResponses();

    const id = Number(document.getElementById("updateId").value);
    const name = document.getElementById("updateName").value.trim();

    if (!name) {
        return;
    }

    try {
        await sendRequest(
            `${API_URL}/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: id,
                    name: name
                })
            },
            "updateResponse",
            "Product updated successfully"
        );

    } catch (error) {
        console.error("Update product error:", error);
    }
});

// ==========================
// Get All Products
// ==========================

getAllButton.addEventListener("click", async () => {
    hideAllResponses();

    try {
        const products = await sendRequest(
            API_URL,
            {},
            "getAllResponse",
            "Products retrieved successfully"
        );

        productList.innerHTML = "";

        if (!products || products.length === 0) {
            productList.innerHTML =
                '<p class="empty-message">No products found.</p>';
            return;
        }

        products.forEach((product) => {
            const item = document.createElement("div");
            item.className = "product-item";

            const id = document.createElement("span");
            id.className = "product-id";
            id.textContent = `#${product.id}`;

            const name = document.createElement("span");
            name.className = "product-name";
            name.textContent = product.name;

            item.appendChild(id);
            item.appendChild(name);

            productList.appendChild(item);
        });

    } catch (error) {
        productList.innerHTML =
            '<p class="empty-message">Could not load products.</p>';

        console.error("Get all products error:", error);
    }
});

// ==========================
// Delete Product
// ==========================

deleteForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    hideAllResponses();

    const id = document.getElementById("deleteId").value;

    try {
        await sendRequest(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            },
            "deleteResponse",
            "Product deleted successfully"
        );

        deleteForm.reset();

    } catch (error) {
        console.error("Delete product error:", error);
    }
});

// ==========================
// Reset Database
// ==========================

resetDatabaseButton.addEventListener("click", async () => {

    const confirmed = window.confirm(
        "WARNING: This will permanently delete ALL products from the shared database.\n\nAre you sure you want to continue?"
    );

    if (!confirmed) {
        return;
    }

    hideAllResponses();

    resetDatabaseButton.disabled = true;

    try {
        await sendRequest(
            API_URL,
            {
                method: "DELETE"
            },
            "resetResponse",
            "Database reset successfully. All products have been deleted."
        );

        productList.innerHTML =
            '<p class="empty-message">Database is empty. You can start creating products.</p>';

    } catch (error) {
        console.error("Database reset error:", error);

    } finally {
        resetDatabaseButton.disabled = false;
    }
});