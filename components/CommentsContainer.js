import { React } from "react";

const commentsData = [
    {
        name: "Saranya",
        text: "rytfuygiuhlbjn.m tfugbkhj",
        replies: [],

    },
    {
        name: "Saranya",
        text: "rytfuygiuhlbjn.m tfugbkhj",
        replies: [
            {
                name: "Saranya",
                text: "rytfuygiuhlbjn.m tfugbkhj",
                replies: [],

            },
            {
                name: "Saranya",
                text: "rytfuygiuhlbjn.m tfugbkhj",
                replies: [],

            },
        ],

    },
    {
        name: "Saranya",
        text: "rytfuygiuhlbjn.m tfugbkhj",
        replies: [],

    },
    {
        name: "Saranya",
        text: "rytfuygiuhlbjn.m tfugbkhj",
        replies: [],

    },

];


const Comment = ({ data }) => {
    const { name, text } = data;
    return (
        <div className="flex shadow-sm bg-gray-100 p-2 rounded-lg">
            <img className="w-12 h-12" alt="user"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2XHmxROgOWcYHKaEW2-hBs09sUbpH-9kZarUft67BeA&s=10" />
            <div className="px-3">
                <p className="font-bold">{name}</p>
                <p>{text}</p>
            </div>
        </div>

    );
};


const CommentsList = ({ comments }) => {
    return comments.map((comment, index) => (
        <div  key={index} >
            <Comment data={comment} />
            <div className="pl-5 ml-5   border-l border-gray-400">
                <CommentsList comments={comment.replies} />
            </div>
        </div>
    )
    );

};

const CommentsContainer = () => {
    return (
        <div className="m-5 p-2">
            <h1 className="text-2xl font-bold">Comments:</h1>
            <CommentsList comments={commentsData} />

        </div>
    );
};

export default CommentsContainer;