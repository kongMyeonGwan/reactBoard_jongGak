/**
 * 게시글 목록 화면입니다
 *
 * JSP 형식으로 생각하면
 * boardList.jsp파일과 비슷한 역할을 합니다
 */

import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function BoardListPage() {
  /*
        화면 출력이 잘 되는지 확인하기 위한 임시 게시글입니다.

        아직 서버나 localStorage에서 가져오는 데이터가 아닙니다.
        BoardListPage 안에서 직접 만든 테스트 데이터입니다.
    */
  const savedPosts = localStorage.getItem("posts");
  const posts = savedPosts ? JSON.parse(savedPosts) : [];
  // const posts = [
  //   {
  //     id: 1,
  //     title: "첫번째 게시글 입니다.",
  //     writer: "관리자",
  //     createdAt: "2026-07-16",
  //     viewCount: 10,
  //   },
  //   {
  //     id: 2,
  //     title: "두번째 게시글 입니다.",
  //     writer: "관리자",
  //     createdAt: "2026-07-15",
  //     viewCount: 99,
  //   },
  //   {
  //     id: 3,
  //     title: "세번째 게시글 입니다.",
  //     writer: "관리자",
  //     createdAt: "2026-07-16",
  //     viewCount: 13,
  //   },
  // ];
  const navigate = useNavigate();

  const handleWriteClick = () => {
    navigate("/boards/write");
  };

  const handleDetailClick = (id) => {
    navigate(`/boards/${id}`);
  };

  return (
    <Layout>
      <section>
        {/* 게시판 목록 페이지의 제목입니다. */}
        <h2>게시판</h2>
        {/* 게시판 화면에 대한 설명입니다 */}
        <p>게시글을 확인하고 새로운 글을 작성할 수 있습니다.</p>
        {/* type="button"을 작성하면 이 버튼이 form을 전송하는 버튼이 아니라
      일반 버튼이라는 뜻입니다
      아직 클릭 기능은  연결하지 않습니다 */}
        <button type="button" onClick={handleWriteClick}>
          글쓰기
        </button>
      </section>
      {/* 게시글 목록을 표시할 영역입니다.
      
      table 태그는 표 전체를 의미합니다.*/}
      <section>
        <table>
          {/* thead는 표의 제목 영역입니다
            번호, 제목, 작성자, 작성일, 조회수를 각각 하나의 열로 표시합니다.
            */}
          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>작성자</th>
              <th>작성일</th>
              <th>조회수</th>
            </tr>
          </thead>
          {/* tbody는 실제 게시글 데이터가 들어가는 영역입니다.
            아직 데이터가 없으므로
            "posts 배열의 게시글을 map으로 반복하여 표에 출력합니다.
          */}
          <tbody>
            {/* colspan은 여러 칸을 하나로 합치는 HTML 속성입니다 
                
                React JSX에서는 HTML의 colspan이 아니라
                colSpan처럼 대문자 S를 사용해야 합니다.

                현재 표는 총 5개의 열이 있으므로
                5칸을 합치지 위해 colSpan={5}를 작성합니다
                */}
            {/* <td colspan={5}>등록된 게시글이 없습니다.</td> */}
            {posts.map((post) => {
              return (
                <tr key={post.id}>
                  <td>{post.id}</td>
                  {/* <td>{post.title}</td> */}
                  <td>
                    <button
                      type="button"
                      onClick={() => {
                        handleDetailClick(post.id);
                      }}
                    >
                      {post.title}
                    </button>
                  </td>
                  <td>{post.writer}</td>
                  <td>{post.createdAt}</td>
                  <td>{post.viewCount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </Layout>
  );
}

export default BoardListPage;
