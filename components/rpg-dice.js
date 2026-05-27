class RPGDice extends HTMLElement {

    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                .dice {
                    width: 120px;
                    height: 120px;
                    background: #222;
                    color: white;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    font-size: 40px;
                    font-family: Arial;

                    border-radius: 12px;

                    cursor: pointer;
                    user-select: none;

                    transition: 0.2s;
                }

                .dice:hover {
                    transform: scale(1.05);
                }
            </style>

            <div class="dice">?</div>
        `;

        this.dice = shadow.querySelector('.dice');
    }

    connectedCallback() {

        this.sides = Number(this.getAttribute('sides')) || 6;

        this.dice.addEventListener('click', () => {

            const result =
                Math.floor(Math.random() * this.sides) + 1;

            this.dice.textContent = result;
        });
    }
}

customElements.define('rpg-dice', RPGDice);