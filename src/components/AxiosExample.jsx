
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AxiosExample = () => {

    const [user, setUser] = useState([]);
    const [post, setPost] = useState([]);

    // GET USERS API
    useEffect(() => {
        axios.get("http://localhost:5001/")
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    // GET POSTS API
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
                setPost(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div className="container mt-4">

            <h1 className="text-center text-primary">
                List of Users
            </h1>

            <div className="row">
                {user.map((user) => (
                    <div className="col-md-4 mb-3" key={user.id}>
                        <div className="card p-3 shadow">
                            <h3>{user.name}</h3>
                            {/* <p>Username: {user.username}</p>
                            <p>Email: {user.email}</p>
                            <p>Website: {user.website}</p> */}
                        </div>
                    </div>
                ))}
            </div>

            <hr />

            <h2 className="text-center text-success">
                List of Posts
            </h2>

            <div className="row">
                {post.map((post) => (
                    <div className="col-md-6 mb-3" key={post.id}>
                        <div className="card p-3 shadow">
                            <h5>User ID: {post.userId}</h5>
                            <h4>{post.title}</h4>
                            <p>{post.body}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default AxiosExample;
