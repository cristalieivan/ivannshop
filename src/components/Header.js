import React from 'react';

function Header({ onNavigate }) {
    return ( <
        header className = "site-header" >
        <
        div className = "header-inner" >
        <
        div className = "brand" > AC Sneaks < /div> <
        nav className = "nav" >
        <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('top') } > HOME < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('products') } > SHOP < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('collections') } > CATEGORIES < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('deal') } > DEALS < /button> <
        button type = "button"
        className = "nav-link"
        onClick = {
            () => onNavigate('footer') } > CONTACT < /button> <
        /nav> <
        div className = "header-actions" > 🛍️ < /div> <
        /div> <
        /header>
    );
}

export default Header;