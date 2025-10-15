import React from 'react';
import ReactDOM from 'react-dom/client';

import "./style.css";

// const heading = React.createElement("h1", { id: "title", className: "container" }, "Welcome React");

const app = document.getElementById("app");

const root = ReactDOM.createRoot(app);

// const name ="Hareesh";

const CONTAINER = () => {

    const user = {
        name: "Hareesh",
        age: 21
    }

    return <>
        <h1 className='container'>Hello React</h1>
        <p>name:-{user.name} and Age:-{user.age}</p>
    </>
}

root.render(<CONTAINER />);


