import React from "react";
import Carousel from "nuka-carousel";

class ImageGallaryComponent extends React.Component {
    render() {
        return (
            <Carousel>
                <img classname="imgcarou" src="assets/img/reflexologie.png" />
                <img classname="imgcarou"  src="assets/img/reflexologie.png" />
            </Carousel>
        )
    };
}

export default ImageGallaryComponent;