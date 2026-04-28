import React, { useState, forwardRef } from 'react';

const Products = forwardRef(function Products(_, ref) {
    const initial = [
        { id: 1, title: 'Blaze Runner Sneakers', category: 'Shoes', price: 82, reviews: 3200 },
        { id: 2, title: 'Sprint Street Sneakers', category: 'Shoes', price: 94, reviews: 2800 },
        { id: 3, title: 'Sierra Track Shorts', category: 'Shorts', price: 34, reviews: 1200 },
        { id: 4, title: 'Sunset Lounge Shorts', category: 'Shorts', price: 29, reviews: 900 },
        { id: 5, title: 'Cloud Comfort Socks', category: 'Socks', price: 12, reviews: 1900 },
        { id: 6, title: 'Crew Pack Socks', category: 'Socks', price: 15, reviews: 1600 },
        { id: 7, title: 'Bold Seamless Briefs', category: 'Briefs', price: 18, reviews: 1300 },
        { id: 8, title: 'Everyday Stretch Briefs', category: 'Briefs', price: 22, reviews: 1450 },
    ];

    const [products, setProducts] = useState(initial);
    const [activeTab, setActiveTab] = useState('ALL');
    const [wishlist, setWishlist] = useState(new Set());

    function toggleWishlist(id) {
        setWishlist(prev => {
            const copy = new Set(prev);
            if (copy.has(id)) copy.delete(id);
            else copy.add(id);
            return copy;
        });
    }

    function loadMore() {
        const nextItems = [
            { id: products.length + 1, title: 'Neon Rush Sneakers', category: 'Shoes', price: 88, reviews: 720 },
            { id: products.length + 2, title: 'Victory Short', category: 'Shorts', price: 36, reviews: 580 },
            { id: products.length + 3, title: 'Midnight Socks', category: 'Socks', price: 14, reviews: 660 },
            { id: products.length + 4, title: 'Daily Flex Briefs', category: 'Briefs', price: 20, reviews: 540 },
        ];
        setProducts(p => p.concat(nextItems));
    }

    function filtered() {
        if (activeTab === 'ALL') return products;
        return products.filter(p => p.category === activeTab);
    }

    const tabs = ['ALL', 'Shoes', 'Shorts', 'Socks', 'Briefs'];

    return ( <
        section className = "products"
        ref = { ref } >
        <
        div className = "products-inner" >
        <
        h2 className = "products-title" > Shop Shoes, Shorts, Socks & Briefs < /h2> <
        div className = "products-tabs" > {
            tabs.map(tab => ( <
                button key = { tab }
                className = { `tab ${tab === activeTab ? 'active' : ''}` }
                onClick = {
                    () => setActiveTab(tab) } >
                { tab } <
                /button>
            ))
        } <
        /div>

        <
        div className = "product-grid" > {
            filtered().map(p => ( <
                div key = { p.id }
                className = "product-card" >
                <
                div className = "product-media" > { p.category } < /div> <
                div className = "product-meta" >
                <
                div className = "product-cat" > { p.category } < /div> <
                div className = "wishlist"
                style = {
                    { cursor: 'pointer' } }
                onClick = {
                    () => toggleWishlist(p.id) } > { wishlist.has(p.id) ? '♥' : '♡' } <
                /div> <
                /div> <
                div className = "product-title" > { p.title } < /div> <
                div className = "product-bottom" >
                <
                div className = "product-reviews" > ★★★★★ < span className = "rev-count" > {
                    (p.reviews / 1000).toFixed(1) }
                k < /span></div >
                <
                div className = "product-price" > $ { p.price } < /div> <
                /div> <
                /div>
            ))
        } <
        /div>

        <
        div className = "products-footer" >
        <
        button className = "btn-primary"
        onClick = { loadMore } > Load More < /button> <
        /div> <
        /div> <
        /section>
    );
});

export default Products;