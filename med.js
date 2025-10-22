const searchForm = document.querySelector('.search-form');
const shoppingCart = document.querySelector('.shopping-cart');
const uploadForm = document.querySelector('.upload-form');
const defaultBtn = document.querySelector('.default-btn');
const fileName = document.querySelector('.file-name');
const regexp = /[0-9A-Za-z^&'@{}\[\],$=!#().%+~_ \-]+$/;

document.querySelector('#search-btn')?.addEventListener('click', () => {
    searchForm?.classList.toggle('active');
    shoppingCart?.classList.remove('active');
    uploadForm?.classList.remove('active');
});

document.querySelector('#cart-btn')?.addEventListener('click', () => {
    shoppingCart?.classList.toggle('active');
    searchForm?.classList.remove('active');
    uploadForm?.classList.remove('active');
});

document.querySelector('#fa-up-btn')?.addEventListener('click', () => {
    uploadForm?.classList.toggle('active');
    searchForm?.classList.remove('active');
    shoppingCart?.classList.remove('active');
});

window.active = function() {
    defaultBtn?.click();
};

defaultBtn?.addEventListener('change', function() {
    if (this.value) {
        const nameMatch = this.value.match(regexp);
        fileName.textContent = nameMatch ? nameMatch[0] : "No File Chosen";
    } else {
        fileName.textContent = "No File Chosen";
    }
});

window.addEventListener('scroll', () => {
    searchForm?.classList.remove('active');
    shoppingCart?.classList.remove('active');
    uploadForm?.classList.remove('active');
});
