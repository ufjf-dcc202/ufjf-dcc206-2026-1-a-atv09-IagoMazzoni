class UserCard extends HTMLElement {
    constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });

        shadow.innerHTML = `
            <style>
                .card {
                    width: 300px;
                    padding: 20px;
                    border-radius: 12px;
                    background: white;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                    text-align: center;
                    font-family: Arial;
                }

                .photo {
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    overflow: hidden;
                    margin: 0 auto 15px;
                }

                .photo img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .name {
                    font-size: 22px;
                    font-weight: bold;
                    margin-bottom: 10px;
                }

                .bio {
                    color: #555;
                }
            </style>

            <div class="card">
                <div class="photo">
                    <slot name="photo"></slot>
                </div>

                <div class="name">
                    <slot name="name"></slot>
                </div>

                <div class="bio">
                    <slot name="bio"></slot>
                </div>
            </div>
        `;
    }
}

customElements.define('user-card', UserCard);