import React from 'react';

function Hero({ onShopNow }) {
    return ( <
        section className = "hero" >
        <
        div className = "hero-inner" >
        <
        aside className = "social-col" >
        <
        div className = "social" > F < /div> <
        div className = "social" > I < /div> <
        div className = "social" > T < /div> <
        /aside>

        <
        div className = "hero-content" >
        <
        div className = "eyebrow" > AC SNEAKS < /div> <
        h1 className = "hero-title" > Street - ready sneakers, shorts, socks, and briefs. < /h1> <
        p className = "hero-copy" >
        Fresh drops in pink and orange tones, premium comfort, and bold everyday essentials built
        for style and speed. <
        /p> <
        button className = "btn-primary"
        onClick = { onShopNow } > Shop the Drop < /button> <
        div className = "dots" >
        <
        span className = "dot active" / >
        <
        span className = "dot" / >
        <
        /div> <
        /div>

        <
        div className = "hero-media" >
        <
        div className = "media-placeholder" > AC Sneaks < /div> <
        /div> <
        /div> <
        /section>
    );
}

export default Hero;