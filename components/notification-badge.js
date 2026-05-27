class NotificationBadge extends HTMLElement {
    static get observedAttributes() {
        return ['count'];
    }

    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                .badge {
                    min-width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    background: red;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-family: Arial;
                }

                .hidden {
                    display: none;
                }
            </style>

            <div class="badge"></div>
        `;

        this.badge = shadow.querySelector('.badge');
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'count') {
            this.updateBadge(newValue);
        }
    }

    connectedCallback() {
        this.updateBadge(this.getAttribute('count'));
    }

    updateBadge(value) {
        const count = Number(value);

        if (!count || count <= 0) {
            this.badge.classList.add('hidden');
            return;
        }

        this.badge.classList.remove('hidden');
        this.badge.textContent = count;
    }
}

customElements.define('notification-badge', NotificationBadge);