import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';  
import './ChatRoom.css';

const ChatRoom = ({ roomId }) => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [imageFile, setImageFile] = useState(null); // New state for the image file

    const userLogin = useSelector((state) => state.userLogin);
    const { userInfo } = userLogin;

    const fetchMessages = async () => {
        try {
            if (userInfo) {
                const response = await axios.get(`/api/chat/messages/${roomId}/`, {
                    headers: { Authorization: `Bearer ${userInfo.token}` },
                });
                setMessages(response.data);
            }
        } catch (error) {
            console.error('Error fetching messages:', error.response && error.response.data.detail ? error.response.data.detail : error.message);
        }
    };

    useEffect(() => {
        fetchMessages(); 
        const intervalId = setInterval(fetchMessages, 5000); 

        return () => clearInterval(intervalId); 
    }, [roomId, userInfo]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (newMessage.trim() || imageFile) {
            const formData = new FormData();
            formData.append('room_id', roomId);
            formData.append('content', newMessage);
            if (imageFile) {
                formData.append('image', imageFile); // Add image file to FormData
            }
            
            try {
                if (userInfo) {
                    await axios.post('/api/chat/send/', formData, {
                        headers: { 
                            Authorization: `Bearer ${userInfo.token}`,
                            'Content-Type': 'multipart/form-data' // Set content type to multipart
                        },
                    });
                    setNewMessage('');
                    setImageFile(null); // Clear image file after sending
                    // Re-fetch messages after sending
                    fetchMessages();
                }
            } catch (error) {
                console.error('Error sending message:', error.response && error.response.data.detail ? error.response.data.detail : error.message);
            }
        }
    };

    return (
        <div className="card-container">
            <div className="card-header">
                <div className="img-avatar"></div>
                <div className="text-chat">Chat</div>
            </div>
            <div className="card-body">
                <div className="messages-container">
                    {messages.map((msg) => (
                        <div 
                            key={msg.id} 
                            className={`message-box ${msg.sender === userInfo.id ? 'current-user' : 'other-user'} ${msg.sender_is_admin ? 'admin-message' : 'user-message'}`}
                        >
                            <p>{msg.content}</p>
                            {msg.image && <img src={msg.image} alt="Sent" className="message-image" />} {/* Display image if exists */}
                        </div>
                    ))}
                </div>
                <div className="message-input">
                    <form onSubmit={handleSendMessage}>
                        <textarea 
                            placeholder="Type your message here" 
                            className="message-send" 
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => setImageFile(e.target.files[0])} 
                            className="image-upload"
                        />
                        <button type="submit" className="button-send">Send</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ChatRoom;
