import React from 'react';

function Collections({ onShop }) {
    return ( <
        section className = "collections" >
        <
        div className = "collection-grid" >
        <
        div className = "card large" >
        <
        div className = "card-media" > Shoes < /div> <
        div className = "card-body" >
        <
        h3 > SHOE COLLECTION < /h3> <
        button className = "btn-ghost"
        onClick = { onShop } > Shop Shoes < /button> <
        /div> <
        /div>

        <
        div className = "right-grid" >
        <
        div className = "card small" >
        <
        div className = "card-body" >
        <
        h4 > SHORTS < /h4> <
        button className = "btn-ghost"
        onClick = { onShop } > Shop Shorts < /button> <
        /div> <
        div className = "card-media small" > Comfort < /div> <
        /div>

        <
        div className = "card stacked" >
        <
        div className = "card small media-small" > Socks < /div> <
        div className = "card small media-small" > Briefs < /div> <
        /div> <
        /div> <
        /div> <
        /section>
    );
}

export default Collections;