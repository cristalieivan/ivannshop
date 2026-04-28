import React from 'react';

function Features() {
    const items = [
        { id: 1, title: 'Fast Delivery', copy: 'Ready to ship in 24 hours' },
        { id: 2, title: 'Easy Exchanges', copy: 'No-hassle size swaps' },
        { id: 3, title: 'Premium Essentials', copy: 'Designed for comfort and street style' },
    ];

    return ( <
        section className = "features" >
        <
        div className = "features-inner" > {
            items.map(it => ( <
                div className = "feature"
                key = { it.id } >
                <
                div className = "feat-icon" > ✓ < /div> <
                div className = "feat-body" >
                <
                div className = "feat-title" > { it.title } < /div> <
                div className = "feat-copy" > { it.copy } < /div> <
                /div> <
                /div>
            ))
        } <
        /div> <
        /section>
    );
}

export default Features;