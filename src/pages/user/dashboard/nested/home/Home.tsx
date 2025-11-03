import React from "react";
import toast from "react-hot-toast";

export const Home = () => {
    return (
        <div>
            <h1>Home</h1>
            <button onClick={() => toast.success('The Home button was clicked!')}>Click me!</button>
        </div>
    );
}