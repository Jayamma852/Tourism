import React from "react";
import "./Home.css";
import ReactPlayer from "react-player";

const Home = () => {
    return (
        <div className="video-container">
            <ReactPlayer
                url="https://videos.pexels.com/video-files/1550080/1550080-sd_640_360_30fps.mp4"
                controls
                playing={true} // Auto play the video
                width="100%"
                height="auto"
            />
            <div className="video-title">
                Explore The World With Us
            </div>
        </div>
    );
};

export default Home;
