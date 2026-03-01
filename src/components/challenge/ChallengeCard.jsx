import { useState, useRef } from "react";
import { FaPlay, FaPause } from "react-icons/fa";



export default function ChallengeCard() {
    const [showControls, setShowControls] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef();

    const handlePlay = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    }

    return (
        <>
            <div className="card w-100 h-100 rounded-5 bg-transparent position-relative"
                onMouseEnter={() => setShowControls(true)}
                onMouseLeave={() => setShowControls(false)}
            >

                <div className="card-body p-0 rounded-5 overflow-hidden">
                    <video src="./videos/challenge.mp4" className="w-100 h-100" ref={videoRef}></video>
                </div>

                {showControls && (
                    <div className="play-pause-glass position-absolute top-50 start-50 translate-middle" onClick={handlePlay} style={{ cursor: "pointer", zIndex: 10 }}>

                        <div className=" rounded-circle d-flex justify-content-center align-items-center bg-transparent text-light" style={{ width: "50px", height: "50px" }}>
                            {isPlaying ? <FaPause /> : <FaPlay />}
                        </div>
                    </div>

                )}

                <div className="position-absolute bottom-0 start-0 p-3 text-white">
                    <h5 className="mb-0">Your Daily Challenge —</h5>
                    <h5 className="mb-0">Push Your Limits Today</h5>
                </div>


                <div className="position-absolute bottom-0 end-0 p-3 text-white">
                    <span style={{ fontSize: "32px", fontWeight: "bold" }}>2</span>
                    <span className="fs-6">/7 Days</span>
                </div>
            </div>
        </>


    )

}
