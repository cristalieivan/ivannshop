import React from 'react';

function DealOfWeek({ onShopDeal }) {
    return ( <
        section className = "deal-week" >
        <
        div className = "deal-inner" >
        <
        div className = "deal-content" >
        <
        div className = "eyebrow small" > WEEKLY DROP < /div> <
        h3 className = "deal-title" > Limited - time sneaker and streetwear specials < /h3> <
        p className = "deal-copy" >
        Score pink and orange essentials with fast shipping and exclusive bundle pricing. <
        /p> <
        button className = "btn-primary"
        onClick = { onShopDeal } > Shop Deal < /button> <
        /div> <
        div className = "deal-media" > Hot Drop < /div> <
        /div> <
        /section>
    );
}

export default DealOfWeek;