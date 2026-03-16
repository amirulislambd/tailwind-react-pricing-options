import React from 'react';

const Link = ({route}) => {
    return (
        <div>
            <ul>
                <li><a href={route.path}>{route.name}</a></li>
            </ul>
        </div>
    );
};

export default Link;