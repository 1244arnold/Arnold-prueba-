const perfumes = [
    { nombre: "Rasasi Hawas", aroma: "Acuático, canela y melón. Frescura seductora.", precio: "$320.000", img: "https://fimgs.net/mdimg/perfume/m.33588.jpg" },
    { nombre: "JPG Ultra Male", aroma: "Pera intensa y vainilla negra. El rey de la noche.", precio: "$450.000", img: "https://fimgs.net/mdimg/perfume/m.30947.jpg" },
    { nombre: "JPG Le Male Elixir", aroma: "Haba tonka y miel. Dulzor ardiente y elegante.", precio: "$580.000", img: "https://fimgs.net/mdimg/perfume/m.81643.jpg" },
    { nombre: "JPG Le Beau", aroma: "Coco y bergamota. Un paraíso tropical.", precio: "$420.000", img: "https://fimgs.net/mdimg/perfume/m.55126.jpg" },
    { nombre: "Bleu de Chanel", aroma: "Incienso y cítricos. La definición de distinción.", precio: "$650.000", img: "https://fimgs.net/mdimg/perfume/m.25967.jpg" },
    { nombre: "Dior Sauvage Elixir", aroma: "Regaliz y especias. Potencia absoluta.", precio: "$720.000", img: "https://fimgs.net/mdimg/perfume/m.68405.jpg" },
    { nombre: "Versace Eros", aroma: "Menta, manzana y vainilla. Seducción pura.", precio: "$380.000", img: "https://fimgs.net/mdimg/perfume/m.16657.jpg" },
    { nombre: "Azzaro Most Wanted", aroma: "Cardamomo y caramelo. Adictivo.", precio: "$410.000", img: "https://fimgs.net/mdimg/perfume/m.66014.jpg" },
    { nombre: "YSL Y EDP", aroma: "Manzana y maderas. Versatilidad azul.", precio: "$510.000", img: "https://fimgs.net/mdimg/perfume/m.50757.jpg" },
    { nombre: "Spicebomb Extreme", aroma: "Tabaco y vainilla. Explosión invernal.", precio: "$490.000", img: "https://fimgs.net/mdimg/perfume/m.30449.jpg" },
    { nombre: "Stronger With You", aroma: "Castaña y vainilla. Dulce y acogedor.", precio: "$455.000", img: "https://fimgs.net/mdimg/perfume/m.44521.jpg" },
    { nombre: "Prada L'Homme", aroma: "Iris y Neroli. Limpieza impecable.", precio: "$440.000", img: "https://fimgs.net/mdimg/perfume/m.39029.jpg" },
    { nombre: "Acqua di Gio", aroma: "Notas marinas y lima. Frescura eterna.", precio: "$460.000", img: "https://fimgs.net/mdimg/perfume/m.410.jpg" },
    { nombre: "Bad Boy Cobalt", aroma: "Trufa y pimienta rosa. Eléctrico.", precio: "$430.000", img: "https://fimgs.net/mdimg/perfume/m.72261.jpg" },
    { nombre: "Invictus Victory", aroma: "Incienso y limón. El aroma del triunfo.", precio: "$400.000", img: "https://fimgs.net/mdimg/perfume/m.65215.jpg" },
    { nombre: "Dior Homme Intense", aroma: "Iris y cacao. Clase en una botella.", precio: "$530.000", img: "https://fimgs.net/mdimg/perfume/m.13016.jpg" },
    { nombre: "1 Million Royal", aroma: "Lavanda y cedro. Lujo dorado.", precio: "$480.000", img: "https://fimgs.net/mdimg/perfume/m.79344.jpg" },
    { nombre: "Valentino Born in Roma", aroma: "Jengibre y sales minerales. Moderno.", precio: "$475.000", img: "https://fimgs.net/mdimg/perfume/m.55594.jpg" },
    { nombre: "Tom Ford Ombre Leather", aroma: "Cuero y jazmín. Sofisticación.", precio: "$850.000", img: "https://fimgs.net/mdimg/perfume/m.49238.jpg" },
    { nombre: "Eros Flame", aroma: "Cítricos y pimienta. Fuego italiano.", precio: "$395.000", img: "https://fimgs.net/mdimg/perfume/m.52002.jpg" }
];

let carrito = [];

function renderCatalogo() {
    const grid = document.getElementById('perfume-grid');
    grid.innerHTML = perfumes.map((p, index) => `
        <div class="card">
            <img src="${p.img}" alt="${p.nombre}">
            <h3>${p.nombre}</h3>
            <p>${p.aroma}</p>
            <span class="price">${p.precio}</span>
            <button class="add-btn" onclick="agregarAlCarrito(${index})">Añadir al Carrito</button>
        </div>
    `).join('');
}

function agregarAlCarrito(index) {
    carrito.push(perfumes[index]);
    actualizarCarrito();
    toggleCart(true);
}

function actualizarCarrito() {
    document.getElementById('cart-count').innerText = carrito.length;
    const itemsCont = document.getElementById('cart-items');
    itemsCont.innerHTML = carrito.map((item, i) => `
        <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
            <img src="${item.img}" style="width:60px; height:60px; object-fit:contain;">
            <div style="flex:1;">
                <h5 style="font-size:0.9rem;">${item.nombre}</h5>
                <p style="color:var(--accent); font-weight:bold;">${item.precio}</p>
            </div>
            <button onclick="eliminarDelCarrito(${i})" style="border:none; background:none; cursor:pointer;">❌</button>
        </div>
    `).join('');

    let total = carrito.reduce((sum, item) => sum + parseInt(item.precio.replace('$', '').replace('.', '').replace('.', '')), 0);
    document.getElementById('cart-total').innerText = '$' + total.toLocaleString();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function toggleCart(abrir = false) {
    const sidebar = document.getElementById('cart-sidebar');
    if (abrir) sidebar.classList.add('active');
    else sidebar.classList.toggle('active');
}

document.addEventListener('DOMContentLoaded', renderCatalogo);