document.addEventListener("DOMContentLoaded", () => {
    // Menu mobile toggle
    const menuToggle = document.getElementById("menuToggle");
    const menuNav = document.getElementById("menu");
    if (menuToggle && menuNav) {
        menuToggle.addEventListener("click", () => {
            menuNav.classList.toggle("menu-active");
            menuToggle.classList.toggle("toggle-active");
        });
    }

    // Dropdown toggle no mobile
    const dropdowns = document.querySelectorAll(".dropdown > a");
    dropdowns.forEach(dropdownLink => {
        dropdownLink.addEventListener("click", (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = dropdownLink.parentElement;
                parent.classList.toggle("dropdown-active");
            }
        });
    });

    // Máscaras de entrada (Inputs)
    const phoneMask = (value) => {
        if (!value) return "";
        value = value.replace(/\D/g, "");
        value = value.replace(/(\d{2})(\d)/, "($1) $2");
        value = value.replace(/(\d{5})(\d)/, "$1-$2");
        return value.substring(0, 15);
    };

    const cnpjMask = (value) => {
        if (!value) return "";
        value = value.replace(/\D/g, "");
        value = value.replace(/^(\d{2})(\d)/, "$1.$2");
        value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
        value = value.replace(/(\d{4})(\d)/, "$1-$2");
        return value.substring(0, 18);
    };

    // Aplicar masks nos inputs
    const phoneInputs = document.querySelectorAll('input[type="tel"], #wb_phone, #telefone');
    phoneInputs.forEach(input => {
        input.addEventListener("input", (e) => {
            e.target.value = phoneMask(e.target.value);
        });
    });

    const cnpjInput = document.getElementById("cnpj");
    if (cnpjInput) {
        cnpjInput.addEventListener("input", (e) => {
            e.target.value = cnpjMask(e.target.value);
        });
    }

    // Popup do WhatsApp
    window.WhatsButtonPopup = (action) => {
        const wbPopup = document.querySelector(".whatsbutton-popup");
        if (!wbPopup) return;
        if (action === "open") {
            wbPopup.style.display = "flex";
            setTimeout(() => {
                wbPopup.classList.add("wb-popup-active");
            }, 10);
        } else if (action === "close") {
            wbPopup.classList.remove("wb-popup-active");
            setTimeout(() => {
                wbPopup.style.display = "none";
            }, 300);
        }
    };

    // Ações de UX do WhatsApp Button
    const whatsButton = document.getElementById("whatsButton");
    if (whatsButton) {
        whatsButton.addEventListener("click", () => {
            WhatsButtonPopup("open");
        });
    }

    const whatsButtonClose = document.querySelector(".wb-buttonClose");
    if (whatsButtonClose) {
        whatsButtonClose.addEventListener("click", () => {
            WhatsButtonPopup("close");
        });
    }

    const whatsButtonLayer = document.querySelector(".whatsbutton-layer");
    if (whatsButtonLayer) {
        whatsButtonLayer.addEventListener("click", () => {
            WhatsButtonPopup("close");
        });
    }

    // Envio do formulário do WhatsApp
    const whatsButtonForm = document.getElementById("whatsButtonForm");
    if (whatsButtonForm) {
        whatsButtonForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nome = document.getElementById("wb_nome").value.trim();
            const phone = document.getElementById("wb_phone").value.trim();
            const label = document.querySelector(".wb-label");

            if (nome === "" || phone.length < 14) {
                if (label) {
                    label.style.borderColor = "#f7b0b0";
                    label.style.background = "#f5c5c5";
                    label.textContent = "Por favor, preencha os dados corretamente.";
                }
                return;
            }

            // Exibir loading ou sucesso
            const formContent = document.querySelector(".formMessageContent");
            const successContent = document.querySelector(".messageAlert-success");
            const alertContent = document.getElementById("messageAlertContent");

            if (formContent && successContent) {
                formContent.style.display = "none";
                successContent.style.display = "block";
                if (alertContent) {
                    alertContent.innerHTML = `<p style="margin-bottom:15px;">Obrigado, <strong>${nome}</strong>! Redirecionando para o WhatsApp...</p>`;
                }
            }

            // Mensagem personalizada codificada para URL
            const pageTitle = document.title || "2P Empilhadeiras";
            const textMsg = encodeURIComponent(`Olá! Meu nome é ${nome}, gostaria de mais informações e fazer um orçamento (origem: ${pageTitle}).`);
            const phoneClean = "5511950299664"; // Número da empresa
            const waUrl = `https://api.whatsapp.com/send?phone=${phoneClean}&text=${textMsg}`;

            // Redireciona após 1.5s
            setTimeout(() => {
                window.open(waUrl, "_blank");
                // Reseta janela após redirect
                WhatsButtonPopup("close");
                setTimeout(() => {
                    if (formContent && successContent) {
                        formContent.style.display = "block";
                        successContent.style.display = "none";
                        whatsButtonForm.reset();
                        if (label) {
                            label.style.borderColor = "#faebcc";
                            label.style.background = "#fcf8e3";
                            label.textContent = "Fale com a gente pelo WhatsApp";
                        }
                    }
                }, 1000);
            }, 1500);
        });
    }

    // Formulário de contato principal da página /contato
    const contatoForm = document.querySelector(".contato__form");
    if (contatoForm) {
        contatoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nomeVal = document.getElementById("nome").value;
            const emailVal = document.getElementById("email").value;
            const cnpjVal = document.getElementById("cnpj").value;
            const telVal = document.getElementById("telefone").value;
            const msgVal = document.getElementById("mensagem").value;
            const selectVal = document.getElementById("como_nos_conheceu").value;

            // Criar modal/alert de sucesso
            const successDiv = document.createElement("div");
            successDiv.className = "alert alert-success";
            successDiv.style.cssText = "padding: 20px; background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; border-radius: 8px; margin-top: 20px; font-weight: bold;";
            successDiv.innerHTML = `Obrigado pelo contato, ${nomeVal}! Suas informações de orçamento foram processadas com sucesso. Entraremos em contato em breve.`;
            
            contatoForm.parentNode.appendChild(successDiv);
            contatoForm.reset();

            // Monta o mailto para comodidade
            const subject = encodeURIComponent("Solicitação de Orçamento - 2P Empilhadeiras");
            const body = encodeURIComponent(`Nome: ${nomeVal}\nE-mail: ${emailVal}\nCNPJ: ${cnpjVal}\nTelefone: ${telVal}\nComo conheceu: ${selectVal}\n\nMensagem:\n${msgVal}`);
            const mailtoUrl = `mailto:evandro@2pempilhadeiras.com.br?subject=${subject}&body=${body}`;
            
            setTimeout(() => {
                window.location.href = mailtoUrl;
                setTimeout(() => successDiv.remove(), 8000);
            }, 2000);
        });
    }
});

// UX Back no WhatsApp button
window.WhatsButtonBack = () => {
    const formContent = document.querySelector(".formMessageContent");
    const successContent = document.querySelector(".messageAlert-success");
    if (formContent && successContent) {
        formContent.style.display = "block";
        successContent.style.display = "none";
    }
};
