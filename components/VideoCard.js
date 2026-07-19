import React from "react";

const VideoCard = ({ info }) => {
    console.log(info);
    const { snippet, statistics } = info;
    const { channelTitle, thumbnails, title, } = snippet;

    return (
        <div className="p-2 m-2 shadow-lg w-72">
            <div className="rounded-lg">
                <img alt="thumbnail" src={thumbnails.medium.url} />
            </div>
            <ul>
                <li className="py-2 font-bold">{title}</li>
                <li>{channelTitle}</li>
                <li>{statistics.viewCount}</li>
            </ul>
        </div>
    )
};

export const AddVideoCard=({info})=>{
    return(
        <div className="p-1 m-1 border border-red-900">
            <VideoCard info={info}/>
        </div>
    );
};

export default VideoCard;