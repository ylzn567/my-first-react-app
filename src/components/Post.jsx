import styles from './Post.module.css'
import { useState } from 'react'

function Post({ author, content, onClick }) {
   
    const [postContent, setPostContent] = useState(content);

    const handleInputChange = (event) => {
        setPostContent(event.target.value);
    }
    return (
        <div className={styles.container}>
            <h1 className={styles.author}>{author}'s Post</h1>
            <p className={styles.content}>{postContent}</p>
            <input
                className={styles.input}
                type="text"
                placeholder="Write a comment..."
                onChange={handleInputChange} />
        </div>
    )
}

export default Post