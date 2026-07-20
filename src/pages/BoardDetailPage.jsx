import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

const BoardDetailPage = () => {
  const { id } = useParams();
  const targetId = Number(id);
  const savedPosts = localStorage.getItem("posts");
  const posts = savedPosts ? JSON.parse(savedPosts) : [];
  const navigate = useNavigate();
  const post = posts.find((post) => {
    return post.id === targetId;
  });

  const handleListClick = () => {
    navigate("/boards");
  };

  console.log(`id확인 ${id}`);
  console.log(`숫자로 변환된 id확인 ${targetId}`);
  console.log("전체 게시글:", posts);

  const handleDeleteClick = (id) => {
    const isConfirmed = window.confirm("정말 삭제하시겠습니까?");

    if (!isConfirmed) {
      return;
    }

    const filteredPosts = posts.filter((post) => {
      return post.id !== id;
    });

    localStorage.setItem("posts", JSON.stringify(filteredPosts));

    navigate("/boards");
  };

  return (
    <Layout>
      <section>
        <h2>게시글 상세</h2>
        {/* <p>
          현재 게시글 번호: {post?.id ? post.id : "게시글 번호가 없습니다."}
        </p>
        <p>
          찾은 게시글 제목:{" "}
          {post?.title ? post.title : "존재하지 않은 게시글입니다."}
        </p> */}
        {post ? (
          <>
            <p>번호:{post.id}</p>
            <p>제목:{post.title}</p>
            <p>작성자:{post.write}</p>
            <p>작성일:{post.createAt}</p>
            <p>조회수:{post.viewCount}</p>
            <p>내용:{post.content}</p>
          </>
        ) : (
          <p>존재하지 않은 게시글입니다.</p>
        )}
        <button
          type="button"
          onClick={() => {
            handleListClick();
          }}
        >
          목록
        </button>
        <button
          type="button"
          onClick={() => {
            handleDeleteClick(post.id);
          }}
        >
          삭제
        </button>
      </section>
    </Layout>
  );
};

export default BoardDetailPage;
