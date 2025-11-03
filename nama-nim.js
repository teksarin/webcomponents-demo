class NamaNIM extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.nama = this.getAttribute('nama') || 'Lorem Ipsum';
    this.nim = this.getAttribute('nim') || '123456';

    this.shadowRoot.innerHTML = `
      <style>
        .display {
          background-color: #a6cad2ff;
          padding: 5px;
          border: 1px solid #000;
          font-family: sans-serif;
        }
        .nama {
          font-size: 1rem;
        }
        .name{
        font-weight: bold;
        } 

        .nim {
          font-size: 1rem;
        }
        .value{
        font-weight: bold;
        } 
       
      </style>
      <div class="display">
        <div class="nama">Nama: <span class="name">${this.nama}</span></div>
        <div class="nim">NIM: <span class="value">${this.nim}</span></div>
      </div>
    `;
  }

}

customElements.define('nama-nim', NamaNIM);