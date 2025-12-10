class Book {
    // Não é mais necessári: !new.target. A classe obriga usar new para chamar.
    constructor(id, name, author, pages, state) {
        this.id = id;
        this.name = name;
        this.author = author;
        this.pages = pages;
        this.state = state;
    }

    get name() {
        return this._name;
    }
    set name(value) {
        if (!value || value.trim().length === 0) {
            throw new Error("Campo nome vazio!");
        }
        this._name = value.trim();
    }

    get author() {
        return this._author;
    }
    set author(value) {
        if (!value || value.trim().length === 0) {
            throw new Error("Campo autor vazio!");
        }
        this._author = value.trim();
    } 

    get pages() {
        return this._pages;
    }
    set pages(value) {
        if (!value || value < 1) {
            throw new Error("Total de páginas inválido/vazio!")
        }
        this._pages = value;
    }

    // Isso cria uma instância para cada objeto criado, ao invés de compartilhar por prototype, mas resolve o "this losing".
    changeStatus = () => {
        this.state = !this.state;
    }
}

function createID() {
    return crypto.randomUUID()
}
function addBookToLibrary() {
    event.preventDefault();

    try {
        const name = document.querySelector("#bookName").value;
        const author = document.querySelector("#authorName").value;
        const pages = document.querySelector("#pagesTotal").value;

        const stateInput = document.querySelector('input[name="state"]:checked').value;
        if (!stateInput) {
            throw new Error("Selecione se o livro foi lido!");
        }
        const state = stateInput.value === "true";
        
        const newBook = new Book(createID(), name, author, pages, state);
        myLibrary.push(newBook);
        
        // populateLibrary();
        insertBookModal.close();
    } catch (erro) {
        alert(erro.message);
    }
}
function insertBookHTML(book) {
    const div = document.createElement('div');
    div.classList = `book ${book.state}`;

    div.innerHTML = 
    `
        <p class="name">${book.name}</p>
        <p class="author">${book.author}</p>
        <p class="pages">${book.pages} pages.</p>
    `

    div.addEventListener("click", () => {
        book.changeStatus();
        div.classList = `book ${book.state}`; 
    })
        
    libraryHTML.appendChild(div);
}
function populateLibrary() {
    // Função de inicialização da página, para caso permita livros salvos antes.
    // newList e Map funciona para exclusivo de innerHTML. Isso rola em parte com o div.
    
    libraryHTML.innerHTML = "";
    myLibrary.forEach((book) => {
        insertBookHTML(book)
    })

}

const myLibrary = [];
const libraryHTML = document.querySelector('section.library');
const openModalBtn = document.querySelector('[class=open-modal');
const closeModalBtn = document.querySelector('[class=cancel');
const insertBookModal = document.querySelector('dialog');

const addBookBtn = document.querySelector('[type=submit]');

addBookBtn.addEventListener("click", () => {
    addBookToLibrary();
    populateLibrary();
});
openModalBtn.addEventListener("click", () => {
    insertBookModal.showModal();
})

closeModalBtn.addEventListener("click", () => {
    insertBookModal.close();
})

const changer = document.querySelector('.changer');
changer.addEventListener("click", () => {
    myLibrary[0].name = "A VERY GOOD BOOK"; // Funciona por setter!
    populateLibrary()
})

myLibrary.push( new Book(createID(), "The Hobbit", "J.R.R. Tolkien", 295, false) )
populateLibrary()
