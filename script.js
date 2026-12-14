// Idioma da página (pt ou en) e pasta base das imagens (definida no <body> de cada HTML).
const lang = document.documentElement.lang.startsWith("en") ? "en" : "pt";
const imageBase = document.body.dataset.imageBase;

// Apenas dados: textos da interface (aria-labels, títulos) ficam no HTML de cada idioma.
const projects = {
    "sistema-gerencial": {
        title: { pt: "Sistema Gerencial", en: "Management System" },
        images: [
            {
                src: imageBase + "sistema-gerencial/inicio.webp",
                alt: {
                    pt: "Painel de controle do Sistema Gerencial com os módulos de vendas e metas, notas fiscais e contas a pagar",
                    en: "Management System dashboard showing the sales and goals, invoices and accounts payable modules"
                },
                caption: {
                    pt: "Tela inicial (dados fictícios de demonstração)",
                    en: "Home screen (fictitious demo data)"
                }
            },
            {
                src: imageBase + "sistema-gerencial/backup.webp",
                alt: {
                    pt: "Central de Backup com os indicadores e a lista de backups locais armazenados",
                    en: "Backup Center with indicators and the list of stored local backups"
                },
                caption: {
                    pt: "Central de backup do banco de dados",
                    en: "Database backup center"
                }
            },
            {
                src: imageBase + "sistema-gerencial/contas-a-pagar-tema-escuro.webp",
                alt: {
                    pt: "Tela avançada de contas a pagar com filtros, totais do período e tabela de contas, em tema escuro",
                    en: "Advanced accounts payable screen with filters, period totals and a bills table, in dark theme"
                },
                caption: {
                    pt: "Contas a pagar no tema escuro",
                    en: "Accounts payable in dark theme"
                }
            }
        ]
    },

    "olimpo-discord": {
        title: { pt: "Monte Olimpo — Comunidade Discord", en: "Mount Olympus — Discord Community" },
        images: [
            {
                src: imageBase + "olimpo-discord/hades-panteao.webp",
                alt: {
                    pt: "Seção Panteão e Jornada de Ascensão alternada para o domínio roxo de Hades",
                    en: "Pantheon and Ascension Journey section switched to the purple Hades domain"
                },
                caption: {
                    pt: "Domínio de Hades e hierarquia interativa (dados demonstrativos)",
                    en: "Hades domain and interactive hierarchy (demo data)"
                }
            },
            {
                src: imageBase + "olimpo-discord/zeus-hero.webp",
                alt: {
                    pt: "Tela inicial do site Monte Olimpo no domínio de Zeus com brasão dourado e indicadores da comunidade",
                    en: "Mount Olympus home screen in Zeus domain with golden crest and community metrics"
                },
                caption: {
                    pt: "Apresentação no domínio de Zeus",
                    en: "Hero section in Zeus domain"
                }
            },
            {
                src: imageBase + "olimpo-discord/arena-ao-vivo.webp",
                alt: {
                    pt: "Painel ao vivo integrado à API do Discord exibindo templos de voz e membros fictícios",
                    en: "Live status panel integrated with the Discord API showing voice channels and fictitious demo members"
                },
                caption: {
                    pt: "Painel ao vivo com API do Discord (dados fictícios sanitizados)",
                    en: "Live Discord API status panel (sanitized demo data)"
                }
            }
        ]
    },

    "habit-tracker": {
        title: { pt: "Habit Tracker", en: "Habit Tracker" },
        images: [
            {
                src: imageBase + "habit-tracker/hoje.webp",
                alt: {
                    pt: "Painel Hoje do Habit Tracker com barra de progresso, sequência (streak), consistência e categorias coloridas",
                    en: "Habit Tracker Today dashboard with progress bar, streak, 30-day consistency and color-coded categories"
                },
                caption: {
                    pt: "Painel diário com KPIs, streak e categorias",
                    en: "Daily dashboard with KPIs, streak and categories"
                }
            },
            {
                src: imageBase + "habit-tracker/calendario.webp",
                alt: {
                    pt: "Calendário mensal interativo do Habit Tracker exibindo progresso diário e resumo do dia selecionado",
                    en: "Habit Tracker interactive monthly calendar displaying daily progress and selected day summary"
                },
                caption: {
                    pt: "Calendário mensal interativo",
                    en: "Interactive monthly calendar"
                }
            },
            {
                src: imageBase + "habit-tracker/historico-anual.webp",
                alt: {
                    pt: "Mapa anual de consistência do Habit Tracker estilo GitHub com cores por categoria",
                    en: "Habit Tracker GitHub-style annual consistency heatmap with category colors"
                },
                caption: {
                    pt: "Mapa anual de consistência (dados demo)",
                    en: "Annual consistency heatmap (demo data)"
                }
            }
        ]
    },

    "portifolio": {
        title: { pt: "Portfólio", en: "Portfolio" },
        images: [
            {
                src: imageBase + "portifolio/apresentacao.webp",
                alt: {
                    pt: "Seção de apresentação do portfólio",
                    en: "Introduction section of the portfolio"
                },
                caption: {
                    pt: "Seção de apresentação",
                    en: "Introduction section"
                }
            },
            {
                src: imageBase + "portifolio/projetos.webp",
                alt: {
                    pt: "Seção de projetos do portfólio",
                    en: "Projects section of the portfolio"
                },
                caption: {
                    pt: "Seção de projetos",
                    en: "Projects section"
                }
            },
            {
                src: imageBase + "portifolio/sobre.webp",
                alt: {
                    pt: "Seções Sobre e Habilidades do portfólio",
                    en: "About and Skills sections of the portfolio"
                },
                caption: {
                    pt: "Seções Sobre e Habilidades",
                    en: "About and Skills sections"
                }
            }
        ]
    }
};

const previewDialog = document.querySelector("#project-preview");
const previewTitle = document.querySelector("#preview-title");
const previewImage = document.querySelector("#preview-image");
const previewLink = document.querySelector("#preview-link");
const previewCaption = document.querySelector("#preview-caption");
const previewCounter = document.querySelector("#preview-counter");
const previewStatus = document.querySelector("#preview-status");
const previewControls = document.querySelector("#preview-controls");
const previousButton = document.querySelector("#preview-prev");
const nextButton = document.querySelector("#preview-next");
const closePreviewButton = document.querySelector("#close-preview");
const previewButtons = document.querySelectorAll(".preview-trigger");

let currentProject = null;
let currentIndex = 0;

// Mostra a imagem de posição `index` (navegação circular) e pré-carrega a seguinte.
function showImage(index) {
    const total = currentProject.images.length;
    currentIndex = (index + total) % total;

    const image = currentProject.images[currentIndex];

    previewImage.src = image.src;
    previewImage.alt = image.alt[lang];
    previewLink.href = image.src;
    previewCaption.textContent = image.caption[lang];
    previewCounter.textContent = (currentIndex + 1) + " / " + total;
    previewStatus.textContent = (currentIndex + 1) + " / " + total + " — " + image.caption[lang];

    if (total > 1) {
        new Image().src = currentProject.images[(currentIndex + 1) % total].src;
    }
}

function openProjectPreview(projectId) {
    const project = projects[projectId];

    if (!project) {
        return;
    }

    currentProject = project;
    previewTitle.textContent = project.title[lang];

    // Com apenas uma imagem, setas e contador não fazem sentido.
    previewControls.hidden = project.images.length < 2;

    showImage(0);
    previewDialog.showModal();
}

previewButtons.forEach((button) => {
    button.addEventListener("click", () => {
        openProjectPreview(button.dataset.project);
    });
});

previousButton.addEventListener("click", () => showImage(currentIndex - 1));
nextButton.addEventListener("click", () => showImage(currentIndex + 1));

closePreviewButton.addEventListener("click", () => {
    previewDialog.close();
});

// Clique no fundo (backdrop) fecha o dialog.
previewDialog.addEventListener("click", (event) => {
    if (event.target === previewDialog) {
        previewDialog.close();
    }
});

// Setas do teclado. O Esc já é tratado nativamente pelo <dialog>.
previewDialog.addEventListener("keydown", (event) => {
    if (currentProject.images.length < 2) {
        return;
    }

    if (event.key === "ArrowLeft") {
        showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
        showImage(currentIndex + 1);
    }
});

// Swipe no celular: arrastar mais de 50px na horizontal (e mais horizontal que vertical) troca a imagem.
let touchStartX = 0;
let touchStartY = 0;

previewLink.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
}, { passive: true });

previewLink.addEventListener("touchend", (event) => {
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;

    if (currentProject.images.length < 2 || Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) {
        return;
    }

    showImage(dx > 0 ? currentIndex - 1 : currentIndex + 1);
});

// Alternância de tema claro/escuro com persistência em localStorage.
const themeToggleButton = document.querySelector("#theme-toggle");

function syncThemeState() {
    const isDark = document.documentElement.classList.contains("dark");
    if (themeToggleButton) {
        themeToggleButton.setAttribute("aria-pressed", String(isDark));
    }
}

syncThemeState();

if (themeToggleButton) {
    themeToggleButton.addEventListener("click", () => {
        const isDark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        syncThemeState();
    });
}

// Menu mobile recolhível.
const menuToggleButton = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuToggleButton && mobileMenu) {
    menuToggleButton.addEventListener("click", () => {
        const willOpen = mobileMenu.hidden;
        mobileMenu.hidden = !willOpen;
        menuToggleButton.setAttribute("aria-expanded", String(willOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.hidden = true;
            menuToggleButton.setAttribute("aria-expanded", "false");
        });
    });
}

// Botão de copiar endereço de e-mail para a área de transferência.
const copyEmailButton = document.querySelector("#copy-email");
const copyEmailLabel = document.querySelector("#copy-email-label");
const copyIconDefault = document.querySelector("#copy-icon-default");
const copyIconCheck = document.querySelector("#copy-icon-check");
const copyEmailStatus = document.querySelector("#copy-email-status");

if (copyEmailButton && copyEmailLabel) {
    let resetCopyTimer = null;

    function setCopiedVisualState(copied) {
        const defaultLabel = copyEmailButton.dataset.defaultLabel || "Copiar e-mail";
        const copiedLabel = copyEmailButton.dataset.copiedLabel || "Copiado!";

        copyEmailLabel.textContent = copied ? copiedLabel : defaultLabel;

        if (copyIconDefault && copyIconCheck) {
            copyIconDefault.classList.toggle("hidden", copied);
            copyIconCheck.classList.toggle("hidden", !copied);
        }

        copyEmailButton.classList.toggle("border-green-400", copied);
        copyEmailButton.classList.toggle("text-green-300", copied);
        copyEmailButton.classList.toggle("bg-green-950/40", copied);
        copyEmailButton.classList.toggle("border-white", !copied);
        copyEmailButton.classList.toggle("text-gray-200", !copied);

        if (copyEmailStatus) {
            copyEmailStatus.textContent = copied
                ? (copyEmailButton.dataset.copiedAnnounce || copiedLabel)
                : "";
        }
    }

    copyEmailButton.addEventListener("click", async () => {
        const email = copyEmailButton.dataset.email;
        if (!email) {
            return;
        }

        try {
            await navigator.clipboard.writeText(email);
        } catch {
            const tempInput = document.createElement("textarea");
            tempInput.value = email;
            tempInput.setAttribute("readonly", "");
            tempInput.style.position = "fixed";
            tempInput.style.opacity = "0";
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            tempInput.remove();
        }

        setCopiedVisualState(true);
        clearTimeout(resetCopyTimer);
        resetCopyTimer = setTimeout(() => {
            setCopiedVisualState(false);
        }, 2000);
    });
}

// Botão para expandir/recolher os demais projetos além dos 4 principais.
const toggleProjectsButton = document.querySelector("#toggle-projects");
const toggleProjectsLabel = document.querySelector("#toggle-projects-label");
const toggleProjectsIcon = document.querySelector("#toggle-projects-icon");
const extraProjectsContainer = document.querySelector("#extra-projects");

if (toggleProjectsButton && extraProjectsContainer) {
    const moreBaseLabel = toggleProjectsButton.dataset.moreLabel || "Mostrar todos os projetos";
    const lessLabel = toggleProjectsButton.dataset.lessLabel || "Mostrar menos projetos";
    const getMoreLabel = () => `${moreBaseLabel} (${extraProjectsContainer.children.length})`;

    if (toggleProjectsLabel) {
        toggleProjectsLabel.textContent = getMoreLabel();
    }

    toggleProjectsButton.addEventListener("click", () => {
        const willExpand = extraProjectsContainer.hidden;
        extraProjectsContainer.hidden = !willExpand;
        toggleProjectsButton.setAttribute("aria-expanded", String(willExpand));

        if (toggleProjectsLabel) {
            toggleProjectsLabel.textContent = willExpand ? lessLabel : getMoreLabel();
        }

        if (toggleProjectsIcon) {
            toggleProjectsIcon.classList.toggle("rotate-180", willExpand);
        }
    });
}
