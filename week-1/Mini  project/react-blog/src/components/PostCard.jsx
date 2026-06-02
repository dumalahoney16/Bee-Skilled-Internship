import './PostCard.css';

function PostCard({ post }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="post-card">
      <div className="post-card__image-wrap">
        <img
          src={post.image}
          alt={post.title}
          className="post-card__image"
          loading="lazy"
        />
        <span className="post-card__category">{post.category}</span>
      </div>
      <div className="post-card__body">
        <h2 className="post-card__title">{post.title}</h2>
        <p className="post-card__excerpt">{post.excerpt}</p>
        <div className="post-card__meta">
          <span className="post-card__author">{post.author}</span>
          <span className="post-card__dot" aria-hidden="true">·</span>
          <time className="post-card__date" dateTime={post.date}>
            {formattedDate}
          </time>
          <span className="post-card__dot" aria-hidden="true">·</span>
          <span className="post-card__read-time">{post.readTime} min read</span>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
