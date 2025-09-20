import  { useState, useEffect } from 'react';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

//   if (loading) {
//     return <div>Loading...</div>;
//   }

  return (
    <div style={{ maxWidth: 700, margin: 'auto' }}>
      <h2>Posts</h2>
      <input
        type="text"
        placeholder="Search by Title..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className='search-input'
      />
      {
        loading ? <div>Loading...</div> :
          <ul>
        {filteredPosts.length === 0 ? (
          <li>No posts found.</li>
        ) : (
          filteredPosts.map(post => (
            <li key={post.id} className='post' style={{}}>
              <h3 style={{ margin: '0 0 8px 0' }}>{post.title}</h3>
              <p style={{ margin: 0 }}>{post.body}</p>
            </li>
          ))
        )}
      </ul>
      }
     
    </div>
  );
}

export default Posts;
