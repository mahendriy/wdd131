/* Contact form: custom validation, a live character count, and a local
   message log that demonstrates localStorage without pretending to send mail. */

(function () {
    "use strict";

    var form = document.querySelector("#contact-form");

    if (!form) {
        return;
    }

    var fields = {
        name: form.querySelector("#name"),
        email: form.querySelector("#email"),
        topic: form.querySelector("#topic"),
        snack: form.querySelector("#snack"),
        message: form.querySelector("#message"),
        consent: form.querySelector("#consent")
    };

    var errors = {
        name: form.querySelector("#name-error"),
        email: form.querySelector("#email-error"),
        topic: form.querySelector("#topic-error"),
        message: form.querySelector("#message-error"),
        consent: form.querySelector("#consent-error")
    };

    var status = document.querySelector("#form-status");
    var counter = document.querySelector("#message-counter");
    var savedCount = document.querySelector("#saved-message-count");
    var storageKey = "madasnack:messages";

    function loadMessages() {
        try {
            var raw = localStorage.getItem(storageKey);
            var parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function saveMessages(messages) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(messages));
        } catch (error) {
            return;
        }
    }

    function escapeHtml(value) {
        var entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return value.replace(/[&<>"']/g, function (character) {
            return entities[character];
        });
    }

    function validateField(name, value) {
        if (name === "name") {
            if (value.trim().length < 2) {
                return "Please enter your name (at least 2 characters).";
            }
            return "";
        }

        if (name === "email") {
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailPattern.test(value.trim())) {
                return "Please enter a valid email address.";
            }
            return "";
        }

        if (name === "topic") {
            if (value === "") {
                return "Please choose a topic.";
            }
            return "";
        }

        if (name === "message") {
            if (value.trim().length < 20) {
                return "Please write at least 20 characters.";
            }
            if (value.length > 600) {
                return "Please keep your message under 600 characters.";
            }
            return "";
        }

        if (name === "consent") {
            if (value !== "true") {
                return "Please confirm that you understand where this message is saved.";
            }
            return "";
        }

        return "";
    }

    function showError(name, message) {
        var field = fields[name];
        var error = errors[name];

        if (!field || !error) {
            return;
        }

        if (message) {
            error.textContent = message;
            field.setAttribute("aria-invalid", "true");
        } else {
            error.textContent = "";
            field.removeAttribute("aria-invalid");
        }
    }

    function validateForm() {
        var firstInvalid = null;

        Object.keys(fields).forEach(function (name) {
            if (name === "snack") {
                return;
            }

            var field = fields[name];
            var value = field.type === "checkbox" ? String(field.checked) : field.value;
            var message = validateField(name, value);

            showError(name, message);

            if (message && !firstInvalid) {
                firstInvalid = field;
            }
        });

        return firstInvalid;
    }

    function clearErrors() {
        Object.keys(fields).forEach(function (name) {
            showError(name, "");
        });
    }

    function setCounter() {
        if (counter) {
            counter.textContent = `${fields.message.value.length} of 600 characters`;
        }
    }

    function updateSavedMessageCount() {
        if (!savedCount) {
            return;
        }

        var count = loadMessages().length;
        savedCount.textContent = count === 1
            ? `1 message saved in this browser`
            : `${count} messages saved in this browser`;
    }

    function handleSubmit(event) {
        event.preventDefault();

        var firstInvalid = validateForm();

        if (firstInvalid) {
            if (status) {
                status.hidden = true;
            }
            firstInvalid.focus();
            return;
        }

        var topicLabel = fields.topic.options[fields.topic.selectedIndex].text;
        var message = {
            name: fields.name.value.trim(),
            email: fields.email.value.trim(),
            topic: fields.topic.value,
            topicLabel: topicLabel,
            snack: fields.snack.value,
            message: fields.message.value.trim(),
            sentAt: new Date().toISOString()
        };

        var messages = loadMessages();
        messages.push(message);
        saveMessages(messages);

        if (status) {
            status.hidden = false;
            status.className = "form-status form-status--success";
            status.innerHTML = `
                <strong>Thank you, ${escapeHtml(message.name)}.</strong>
                Your note about <em>${escapeHtml(message.topicLabel.toLowerCase())}</em> is saved in this browser.
                This class project does not send messages to a server.
            `;
            status.focus();
        }

        form.reset();
        clearErrors();
        setCounter();
        updateSavedMessageCount();
    }

    function initValidation() {
        Object.keys(fields).forEach(function (name) {
            if (name === "snack") {
                return;
            }

            var field = fields[name];

            field.addEventListener("blur", function () {
                var value = field.type === "checkbox" ? String(field.checked) : field.value;
                showError(name, validateField(name, value));
            });

            if (field.type === "checkbox") {
                field.addEventListener("change", function () {
                    showError(name, validateField(name, String(field.checked)));
                });
            } else {
                field.addEventListener("input", function () {
                    if (field.getAttribute("aria-invalid") === "true") {
                        showError(name, validateField(name, field.value));
                    }
                });
            }
        });
    }

    initValidation();
    setCounter();
    updateSavedMessageCount();

    fields.message.addEventListener("input", setCounter);

    form.addEventListener("input", function () {
        if (status) {
            status.hidden = true;
        }
    });

    form.addEventListener("submit", handleSubmit);
}());
