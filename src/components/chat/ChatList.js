import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';  // To access the Redux store for user authentication
import './ChatList.css';

const ChatList = () => {
    const [rooms, setRooms] = useState([]);
    const [messages, setMessages] = useState([]);  // Stores the chat messages
    const [usernames, setUsernames] = useState([]);  // Stores usernames

    // Get the user info and token from the Redux store
    const userLogin = useSelector((state) => state.userLogin);
    const { userInfo } = userLogin;

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                if (userInfo) {
                    const endpoint = userInfo.isAdmin
                        ? '/api/chat/admin-rooms/'  // Admin chat rooms endpoint
                        : '/api/chat/user-rooms/';  // User chat rooms endpoint

                    // Fetch chat rooms with the token
                    const response = await axios.get(endpoint, {
                        headers: { Authorization: `Bearer ${userInfo.token}` },
                    });

                    setRooms(response.data);
                }
            } catch (error) {
                console.error(
                    'Error fetching chat rooms:',
                    error.response && error.response.data.detail
                        ? error.response.data.detail
                        : error.message
                );
            }
        };

        const fetchUsernames = async () => {
            try {
                if (userInfo) {
                    const response = await axios.get('/api/users/usernames/', {
                        headers: { Authorization: `Bearer ${userInfo.token}` },
                    });
                    setUsernames(response.data);  // Update state with fetched usernames
                }
            } catch (error) {
                console.error('Error fetching usernames:', error.message);
            }
        };

        fetchRooms();
        fetchUsernames();
    }, [userInfo]);

    // Fetch messages for a selected room
    useEffect(() => {
        const fetchMessages = async (roomId) => {
            try {
                if (userInfo) {
                    const response = await axios.get(`/api/chat/rooms/${roomId}/messages`, {
                        headers: { Authorization: `Bearer ${userInfo.token}` },
                    });
                    setMessages(response.data);
                }
            } catch (error) {
                console.error('Error fetching messages:', error.message);
            }
        };

        // Fetch messages when a room is selected
        if (rooms.length > 0) {
            fetchMessages(rooms[0].id); // Just an example; update based on the selected room
        }
    }, [rooms, userInfo]);

    return (
        <div className="card-container">
            <div className="card-header">
                <div className="text-chat">Chat Rooms</div>
            </div>
            <div className="card-body">
                <ul className="messages-container">
                    {rooms.map((room, index) => (
                        <li key={room.id} className="message-box">
                            <Link to={`/chat/${room.id}`} className="room-link">
                                <span className="dot">• Room ID</span> {room.name} (ID: {room.id}) - {usernames[index] || 'Loading...'} {/* Display the fetched username */}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="message-container">
                    {messages.map(message => (
                        <div
                            key={message.id}
                            className={message.sender.isAdmin ? 'admin-message' : 'user-message'}
                        >
                            {message.text}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChatList;
