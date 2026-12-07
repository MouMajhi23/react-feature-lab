import { useState } from "react";

const Box = ({children}) => {
    // if you want to go with element approach - pass element instead of children keyword
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="box">
            <button
                className="btn-toggle"
                onClick={() => setIsOpen((open) => !open)}
            >
                {isOpen ? "–" : "+"}
            </button>
            {isOpen && (
                children
            )}
        </div>
    )
}
export default Box;