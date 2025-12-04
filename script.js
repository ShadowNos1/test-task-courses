const CARD_DATA = [
    { 
        id: 1, 
        title: "The Ultimate Google Ads Training Course", 
        category: "marketing", 
        categoryName: "Marketing", 
        price: "$100", 
        author: "Jerome Bell", 
        image: "assets/img/person1.png" 
    },
    { 
        id: 2, 
        title: "Product Management Fundamentals", 
        category: "management", 
        categoryName: "Management", 
        price: "$480",
        author: "Marvin McKinney", 
        image: "assets/img/person2.png" 
    },
    { 
        id: 3, 
        title: "HR Management and Analytics", 
        category: "hr-recruiting", 
        categoryName: "HR & Recruiting", 
        price: "$200", 
        author: "Leslie Alexander Li", 
        image: "assets/img/person3.png" 
    },
    { 
        id: 4, 
        title: "Brand Management & PR Communications", 
        category: "marketing", 
        categoryName: "Marketing", 
        price: "$530", 
        author: "Kristin Watson", 
        image: "assets/img/person4.png" 
    },
    { 
        id: 5, 
        title: "Graphic Design Basic", 
        category: "design", 
        categoryName: "Design", 
        price: "$500", 
        author: "Guy Hawkins", 
        image: "assets/img/person5.png" 
    },
    { 
        id: 6, 
        title: "Business Development Management", 
        category: "management", 
        categoryName: "Management", 
        price: "$400", 
        author: "Dianne Russell", 
        image: "assets/img/person6.png" 
    },
    { 
        id: 7, 
        title: "Highload Software Architecture", 
        category: "development", 
        categoryName: "Development", 
        price: "$600", 
        author: "Brooklyn Simmons", 
        image: "assets/img/person7.png" 
    },
    { 
        id: 8, 
        title: "Human Resources - Selection and Recruitment", 
        category: "hr-recruiting", 
        categoryName: "HR & Recruiting", 
        price: "$150", 
        author: "Kathryn Murphy", 
        image: "assets/img/person8.png" 
    },
    { 
        id: 9, 
        title: "User Experience: Human-centered Design", 
        category: "design", 
        categoryName: "Design", 
        price: "$240", 
        author: "Cody Fisher", 
        image: "assets/img/person9.png" 
    },
];

const cardListElement = document.getElementById('card-list');
const searchInput = document.getElementById('search-input');
const filterPanel = document.querySelector('.filter-panel');
const emptyMessage = document.getElementById('empty-message');
const searchForm = document.querySelector('.search-form');

let currentCategory = 'all';


function createCardMarkup(card) {
    return `
        <div class="card" data-category="${card.category}">
            <div class="card__image-wrapper">
                <img class="card__image" src="${card.image}" alt="Instructor ${card.author}">
            </div>
            <div class="card__content">
                <span class="card__category-tag" data-tag="${card.category}">${card.categoryName}</span>
                <h2 class="card__title">${card.title}</h2>
                <div class="card__meta">
                    <span class="card__price">${card.price}</span>
                    <span class="card__author">by ${card.author}</span>
                </div>
            </div>
        </div>
    `;
}

function renderCards(cards) {
    cardListElement.innerHTML = ''; 
    
    if (cards.length === 0) {
        emptyMessage.style.display = 'block';
        cardListElement.style.display = 'none';
        return;
    }
    
    emptyMessage.style.display = 'none';
    cardListElement.style.display = 'grid'; 

    const fragment = document.createDocumentFragment();
    cards.forEach(card => {
        const div = document.createElement('div');
        div.innerHTML = createCardMarkup(card);
        fragment.appendChild(div.firstElementChild);
    });

    cardListElement.appendChild(fragment);
}

function filterAndSearch() {
    let filteredData = CARD_DATA;
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (currentCategory !== 'all') {
        filteredData = filteredData.filter(card => card.category === currentCategory);
    }

    if (searchTerm) {
        filteredData = filteredData.filter(card => 
            card.title.toLowerCase().includes(searchTerm)
        );
    }

    renderCards(filteredData);
}

filterPanel.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-panel__button');
    
    if (button) {
        const newCategory = button.dataset.category;

        document.querySelectorAll('.filter-panel__button').forEach(btn => {
            btn.classList.remove('filter-panel__button--active');
        });

        button.classList.add('filter-panel__button--active');

        currentCategory = newCategory;
        filterAndSearch();
    }
});

searchInput.addEventListener('input', filterAndSearch);

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
});

document.addEventListener('DOMContentLoaded', () => {
    filterAndSearch(); 
});