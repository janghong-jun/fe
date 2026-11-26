import { useState } from 'react';

interface Post {
  id: number;
  title: string;
}

const initialPosts: Post[] = [
  { id: 1, title: 'React 기초' },
  { id: 2, title: 'useMemo 학습' },
  { id: 3, title: '불변성 이해하기' },
];

const PostDetail = () => {
  const [past, setPast] = useState<Post[][]>([]);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [future, setFuture] = useState<Post[][]>([]);

  const updatePost = (id: number) => {
    setPast((prev) => [...prev, posts]);

    setPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, title: `${post.title} (수정됨)` } : post)),
    );

    // 새로운 변경이 생기면 Redo 기록은 초기화
    setFuture([]);
  };

  const undo = () => {
    if (past.length === 0) return;

    const previousPosts = past[past.length - 1];

    setFuture((prev) => [...prev, posts]);
    setPosts(previousPosts);
    setPast((prev) => prev.slice(0, -1));
  };

  const redo = () => {
    if (future.length === 0) return;

    const nextPosts = future[future.length - 1];

    setPast((prev) => [...prev, posts]);
    setPosts(nextPosts);
    setFuture((prev) => prev.slice(0, -1));
  };
  return (
    <div className="innner">
      <p>게시글 목록</p>

      {posts.map((post) => (
        <div key={post.id}>
          <p>{post.title}</p>

          <div className="btns">
            <button onClick={() => updatePost(post.id)}>수정</button>
          </div>
        </div>
      ))}

      <div className="btns">
        <button onClick={undo} disabled={past.length === 0}>
          Undo ({past.length})
        </button>

        <button onClick={redo} disabled={future.length === 0}>
          Redo ({future.length})
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
