document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".lb-filter");
    const productCards = document.querySelectorAll(".lb-product-card");
    const filterStatus = document.querySelector(".lb-filter-status");

    function filterProducts(category) {
        let visibleCount = 0;

        productCards.forEach(function (card) {
            const matches = category === "all" || card.dataset.category === category;
            card.hidden = !matches;
            if (matches) {
                visibleCount += 1;
            }
        });

        if (filterStatus) {
            filterStatus.textContent = "Se muestran " + visibleCount + " productos.";
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterButtons.forEach(function (item) {
                const isActive = item === button;
                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            filterProducts(button.dataset.filter);
        });
    });

    const form = document.querySelector("#contact-form");
    if (!form) {
        return;
    }

    const nameField = form.querySelector("#contact-name");
    const emailField = form.querySelector("#contact-email");
    const messageField = form.querySelector("#contact-message");
    const status = form.querySelector("#form-status");
    const whatsappLink = form.querySelector("#whatsapp-link");
    const fields = [nameField, emailField, messageField];
    const phoneNumber = "56930549400";

    function validateField(field) {
        const value = field.value.trim();
        let error = "";

        if (!value) {
            error = "Este campo es obligatorio.";
        } else if (field === emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Ingresa un correo electrónico válido.";
        } else if (field === messageField && value.length < 5) {
            error = "Escribe un mensaje de al menos 5 caracteres.";
        }

        const errorElement = form.querySelector("#" + field.id.replace("contact-", "") + "-error");
        field.setAttribute("aria-invalid", String(Boolean(error)));
        if (errorElement) {
            errorElement.textContent = error;
        }
        return !error;
    }

    form.addEventListener("blur", function (event) {
        if (fields.includes(event.target)) {
            validateField(event.target);
        }
    }, true);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        whatsappLink.hidden = true;

        let firstInvalidField = null;
        fields.forEach(function (field) {
            if (!validateField(field) && !firstInvalidField) {
                firstInvalidField = field;
            }
        });

        if (firstInvalidField) {
            status.textContent = "Revisa los campos indicados antes de continuar.";
            firstInvalidField.focus();
            return;
        }

        const text = [
            "Hola, soy " + nameField.value.trim() + ".",
            "Mi correo es " + emailField.value.trim() + ".",
            messageField.value.trim()
        ].join(" ");

        const whatsappUrl = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(text);
        whatsappLink.href = whatsappUrl;
        whatsappLink.hidden = false;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        status.textContent = "Confirma el envío en WhatsApp. Si no se abrió, continúa con el enlace.";
    });
});
