document.getElementById('print').addEventListener('click',()=>window.print());
const links=[...document.querySelectorAll('[data-nav]')];
function updateNav(){const active=location.hash.slice(1)||'home';links.forEach(link=>{if(link.dataset.nav===active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')})}
window.addEventListener('hashchange',updateNav);updateNav();
