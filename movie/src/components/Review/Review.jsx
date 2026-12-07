import { useState } from "react"
import Star from "./Star"
import PropTypes from "prop-types";

//we place it outside because we don't want this object to regenerate everytime the function get called
const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
}

const starContainerStyle = {
    display: 'flex',
}

Review.propTypes = {
    maxRating: PropTypes.number,
    defaultRating: PropTypes.number,
    color: PropTypes.string,
    size: PropTypes.number,
    messages: PropTypes.array,
    className: PropTypes.string,
    onSetRating: PropTypes.func,
}

export default function Review({
    
        maxRating = 4,
        color = "#fcc149",
        size = "22",
        fill = "#fcc149",
        stroke = "#fcc149",
        onSetRating,

    }){
const [rating, setRating] = useState(0);
const [tempRating, setTempRating] = useState(0);
const textStyle = {
    lineHeight: "1",
    margin: 0,
    color,
    fontSize: `${size}px`
}

function handleRating(rating) {
    setRating(rating);
    onSetRating(rating);
}

return (
    <div style={containerStyle}>
        <div style={starContainerStyle}>
            {Array.from({ length: maxRating }, (_, i) => (
                <Star
                    fill={fill}
                    key={i}
                    onRate={() => handleRating(i + 1)}
                    isFull={tempRating ? tempRating >= i + 1 : rating >= i + 1}
                    onTempRatingHover={() => setTempRating(i + 1)}
                    onTempRatingLeave={() => setTempRating(0)}
                />
            ))}
        </div>
        <p style={textStyle}>{tempRating || rating || ""}</p>
    </div>
)
}
