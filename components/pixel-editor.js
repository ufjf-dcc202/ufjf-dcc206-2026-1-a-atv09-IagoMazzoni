class PixelEditor extends HTMLElement {
    constructor() {
        super();

        this.currentColor = '#000000';

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                .toolbar {
                    margin-bottom: 10px;
                }

                .grid {
                    display: grid;
                    gap: 1px;
                    background: #ccc;
                    width: fit-content;
                }

                .cell {
                    width: 25px;
                    height: 25px;
                    background: white;
                    cursor: pointer;
                }
            </style>

            <div class="toolbar">
                <input type="color" id="colorPicker" value="#000000">
            </div>

            <div class="grid"></div>
        `;

        this.grid = shadow.querySelector('.grid');
        this.colorPicker = shadow.querySelector('#colorPicker');
    }

    connectedCallback() {
        const width = Number(this.getAttribute('width')) || 16;
        const height = Number(this.getAttribute('height')) || 16;

        this.grid.style.gridTemplateColumns = `repeat(${width}, 25px)`;

        for (let i = 0; i < width * height; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            this.grid.appendChild(cell);
        }

        this.colorPicker.addEventListener('input', (event) => {
            this.currentColor = event.target.value;
        });

        this.grid.addEventListener('click', (event) => {
            if (event.target.classList.contains('cell')) {
                event.target.style.backgroundColor = this.currentColor;
            }
        });
    }
}

customElements.define('pixel-editor', PixelEditor);