const filterbtn = document.querySelectorAll('.filter button');
const products = document.querySelectorAll('.product');


filterbtn.forEach(filter => {

    filter.addEventListener('click', () => {
        const datafilter = filter.dataset.filter;

        filterbtn.forEach(btn => btn.classList.remove("active"));
        filter.classList.add("active");

        products.forEach(product => {
            const dataname = product.dataset.name;

            if (datafilter == 'All' || datafilter == dataname) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});