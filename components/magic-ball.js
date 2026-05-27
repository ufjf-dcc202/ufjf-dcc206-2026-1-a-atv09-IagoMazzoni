class MagicBall extends HTMLElement {
    constructor() {
        super();

        this.answers = [
            'Sim',
            'Não',
            'Talvez',
            'Vai dar ruim!',
            'As perspectivas não são boas',
            'Com certeza',
            'Tente novamente'
        ];

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                .ball {
                    width: 250px;
                    height: 250px;
                    border-radius: 50%;
                    background: #111;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 20px;
                    text-align: center;
                    cursor: pointer;
                    padding: 20px;
                    user-select: none;
                    box-shadow: 0 0 20px rgba(0,0,0,0.4);
                }
            </style>

            <div class="ball">
                Clique aqui
            </div>
        `;

        this.ball = shadow.querySelector('.ball');
    }

    connectedCallback() {
        this.ball.addEventListener('click', () => {
            const randomIndex = Math.floor(Math.random() * this.answers.length);
            this.ball.textContent = this.answers[randomIndex];
        });
    }
}

customElements.define('magic-ball', MagicBall);