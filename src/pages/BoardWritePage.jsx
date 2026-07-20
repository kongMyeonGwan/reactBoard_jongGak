import Layout from "../components/Layout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BoardWritePage = () => {
  const [title, setTitle] = useState("");
  const [writer, setWriter] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const handleListClick = () => {
    navigate("/boards");
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    if (title.trim() === "") {
      alert("제목을 입력해주세요");
      return;
    }
    if (writer.trim() === "") {
      alert("작성자를 입력해주세요");
      return;
    }
    if (content.trim() === "") {
      alert("내용을 입력해주세요");
      return;
    }

    const newPost = {
      id: Date.now(),
      title: title,
      writer: writer,
      content: content,
      createdAt: new Date().toISOString().slice(0, 10),
      viewCount: 0,
    };

    const savedPosts = localStorage.getItem("posts");
    const posts = savedPosts ? JSON.parse(savedPosts) : [];

    posts.push(newPost);
    localStorage.setItem("posts", JSON.stringify(posts));
    console.log(localStorage.getItem("posts"));
    navigate("/boards");
  };

  return (
    <Layout>
      <section>
        <h2>게시글 작성</h2>
        <p>새로운 게시글을 작성할 수 있습니다.</p>
      </section>
      <section>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">제목</label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              placeholder="제목을 입력하세요"
              onChange={(event) => {
                setTitle(event.target.value);
              }}
            />
            {/* <p>현재 입력한 제목 : {title}</p> */}
          </div>

          <div>
            <label htmlFor="writer">작성자</label>

            <input
              type="text"
              id="writer"
              name="writer"
              placeholder="작성자를 입력하세요."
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
              name="content"
              placeholder="내용을 입력하세요."
              rows={10}
              value={content}
              onChange={(event) => {
                setContent(event.target.value);
              }}
            />
            {/* <p>입력한 본문 : {content}</p> */}
          </div>
          <div>
            <button type="button" onClick={handleListClick}>
              목록
            </button>
            <button type="submit">작성</button>
          </div>
        </form>
      </section>
    </Layout>
  );
};

export default BoardWritePage;
