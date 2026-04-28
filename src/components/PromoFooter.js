import React, { useState } from 'react';

function PromoFooter({ onSubscribe }) {
    const [email, setEmail] = useState('');
    const [msg, setMsg] = useState('');

    function subscribe() {
        if (!email || !email.includes('@')) {
            setMsg('Please enter a valid email');
            return;
        }
        setMsg('Thanks! Subscribed.');
        onSubscribe && onSubscribe(email);
    }

    return ( <
        footer className = "promo-footer" >
        <
        div className = "promo-inner" >
        <
        div className = "promo-left" >
        <
        div className = "promo-media" > AC < /div> <
        div className = "promo-info" >
        <
        h4 > AC Sneaks < /h4> <
        p > Your destination
        for fresh sneakers, bold shorts, cozy socks, and premium briefs. < /p> <
        div className = "social-dots" > ✦✦✦✦ < /div> <
        /div> <
        /div>

        <
        div className = "promo-columns" >
        <
        div className = "col" >
        <
        h5 > Shop < /h5> <
        ul >
        <
        li > Shoes < /li> <
        li > Shorts < /li> <
        li > Socks < /li> <
        li > Briefs < /li> <
        /ul> <
        /div> <
        div className = "col" >
        <
        h5 > Company < /h5> <
        ul >
        <
        li > About < /li> <
        li > Careers < /li> <
        li > Contact < /li> <
        /ul> <
        /div> <
        div className = "col" >
        <
        h5 > Support < /h5> <
        ul >
        <
        li > Help Center < /li> <
        li > Returns < /li> <
        li > Shipping < /li> <
        /ul> <
        /div> <
        div className = "col cta" >
        <
        h5 > Subscribe < /h5> <
        input className = "sub-input"
        value = { email }
        onChange = { e => setEmail(e.target.value) }
        placeholder = "Email address" /
        >
        <
        button className = "btn-primary"
        onClick = { subscribe } > Subscribe < /button> {
            msg && < div style = {
                    { marginTop: 8, color: '#444' } } > { msg } < /div>} <
                /div> <
                /div> <
                /div> <
                /footer>
        );
    }

    export default PromoFooter;