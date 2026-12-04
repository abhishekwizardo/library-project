const myLibrary = []; 

const display = document.querySelector("#grid"); 

function Book(name, author, pages, hasRead,image ){

    if(!new.target){
        throw Error("Error, use new"); 
    }

    this.id = crypto.randomUUID(); 
    this.name = name;
    this.author = author;
    this.pages = pages; 
    this.hasRead = hasRead;
    this.image =  image; 
    
    this.info = ()=>{
        const status = hasRead ? "has been read" : "Not read yet"; 
        return `${name} written by ${author} has ${pages} pages , ${status}`;  
    }
}

const Book1 = new Book("A Thousand Splendid Suns", "Khaleed Hosseini", 400, false,"images/a thousand splendid suns.jpg");
myLibrary.push(Book1);
displayMyLibrary(); 

function displayMyLibrary(){

    display.innerHTML = ''; 

    for(const book of myLibrary){

        const card = document.createElement('div'); 
        const name = document.createElement('h5');
        const authored = document.createElement('h7'); 
        const Pages = document.createElement('p'); 
        const checkbox = document.createElement('input'); 
        const image = document.createElement('img');
        const text = document.createElement('p'); 
        const checker = document.createElement('div'); 
        
        if (book.image instanceof File) {
            image.src = URL.createObjectURL(book.image);
        } else {
            image.src = book.image;
        }
        card.className = "card";    
        checkbox.type = "checkbox"; 
        checkbox.checked = book.hasRead; 
        name.textContent = book.name; 
        authored.textContent = book.author; 
        Pages.textContent = book.pages; 
        text.textContent ="Read:  "; 
        checker.className = "labels"; 
        checker.append(text, checkbox); 

        checkbox.addEventListener("change",(e)=>{
            book.hasRead = e.target.checked; 
        }); 

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';

        deleteBtn.addEventListener('click', () => {
            const index = myLibrary.findIndex((b) => b.id === book.id);

            if(index !== -1){
                myLibrary.splice(index, 1);
            }

            displayMyLibrary();
        });

        card.append(image,name,authored,Pages,checker,deleteBtn); 
        display.append(card); 

    }
  
}

function Add2Library(){

    const name = document.querySelector("#NewName").value; 
    const author = document.querySelector("#Author").value; 
    const pages = document.querySelector("#Pages").value;
    const hasRead = document.querySelector("#hasRead").checked; 
    const image = document.querySelector("#bookImage").files[0]; 

    const Book2 = new Book(name, author, pages, hasRead, image); 

    myLibrary.push(Book2);  
    displayMyLibrary(); 
}


const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    Add2Library();

    form.reset();
});




