import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BoardEditPage = () => {
  const { id } = useParams();
  const targetId = Number(id);
  const savedPosts = localStorage.getItem("posts");
  const posts = savedPosts ? JSON.parse(savedPosts) : [];
  const post = posts.find((post) => {
    return post.id === targetId;
  });
  const [title, setTitle] = useState(post?.title ?? "");
  const [writer, setWriter] = useState(post?.writer ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const navigate = useNavigate();

  const updatedPosts = posts.map((post) => {
    if (!post) {
      return post;
    }
    if (post.id === targetId) {
      return {
        ...post,
        title: title,
        writer: writer,
        content: content,
      };
    }
    return post;
  });

  const handleListClick = () => {
    navigate("/boards");
  };

  console.log("수정 전 게시물 : ", post);
  console.log("수정 후 게시물 : ", updatedPosts);

  const handleSumit = (event) => {
    event.preventDefault();
    if (title.trim() === "") {
      alert("제목을 입력해 주세요.");
      return;
    }

    if (writer.trim() === "") {
      alert("작성자를 입력해 주세요.");
      return;
    }

    if (content.trim() === "") {
      alert("내용을 입력해 주세요.");
      return;
    }

    localStorage.setItem("posts", JSON.stringify(updatedPosts));
    handleListClick();
  };

  return (
    <>
      <h1>게시글 수정</h1>
      <p>게시글 번호 : {id}</p>
      <form onSubmit={handleSumit}>
        <div>
          <label htmlFor="title">제목</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
            }}
          />
        </div>
        <div>
          <label htmlFor="writer">작성자</label>
          <input
            id="writer"
            type="text"
            value={writer}
            onChange={(event) => {
              setWriter(event.target.value);
            }}
          />
        </div>
        <div>
          <label htmlFor="content">내용</label>
          <textarea
            id="content"
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
            }}
          />
          <button type="submit">수정완료</button>
        </div>
      </form>
      <button type="button" onClick={handleListClick}>
        목록으로
      </button>
    </>
  );
};

export default BoardEditPage;
