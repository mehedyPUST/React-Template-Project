import React from 'react';

const Button = ({ buttonClass, btnName }) => {
    return (
        <button className={buttonClass}>{btnName}</button>
    );
};

export default Button;