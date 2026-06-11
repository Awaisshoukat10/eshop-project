import React from 'react';
import { useParams } from 'react-router-dom';
import ChatRoom from './ChatRoom';
import ChatList from './ChatList';
import { useSelector } from 'react-redux';  
import './ChatRoom.css';  

const ChatRoomListScreen = () => {
    const { roomId } = useParams();

    const userLogin = useSelector((state) => state.userLogin);
    const { userInfo } = userLogin;

    return (
        <div className="chat-room-list-container">
            {userInfo && <ChatList userToken={userInfo.token} />}
            {roomId && userInfo && <ChatRoom roomId={roomId} userToken={userInfo.token} />}
        </div>
    );
};

export default ChatRoomListScreen;
