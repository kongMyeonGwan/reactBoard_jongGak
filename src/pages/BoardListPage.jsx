/**
 * 게시글 목록 화면입니다
 *
 * JSP 형식으로 생각하면
 * boardList.jsp파일과 비슷한 역할을 합니다
 */

import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function BoardListPage() {
  /*
        화면 출력이 잘 되는지 확인하기 위한 임시 게시글입니다.

        아직 서버나 localStorage에서 가져오는 데이터가 아닙니다.
        BoardListPage 안에서 직접 만든 테스트 데이터입니다.
    */
  const [currentPage, setCurrentPage] = useState(1);
  const savedPosts = localStorage.getItem("posts");
  const posts = savedPosts ? JSON.parse(savedPosts) : [];
  const [keyword, setKeyword] = useState("");
  const sortedPosts = [...posts].sort((a, b) => {
    return b.id - a.id;
  });
  const filteredPosts = sortedPosts.filter((post) => {
    return post.title.includes(keyword);
  });
  const postsPerPage = 5;
  // const totalPages = Math.ceil(sortedPosts.length / postsPerPage);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => {
    return index + 1;
  });
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  // const currentPosts = sortedPosts.slice(startIndex, endIndex);
  const currentPosts = filteredPosts.slice(startIndex, endIndex);
  // const [searchKeyword, setSearchKeyword] = useState("");

  console.log(`전체게시글 수 : ${sortedPosts.length}`);
  console.log(`현재 페이지 게시글 : JSON.parse(${currentPosts})`);
  console.log(`전체페이지 : ${totalPages}`);
  console.log(`페이지 번호 배열 : ${pageNumbers}`);

  const navigate = useNavigate();

  const handleWriteClick = () => {
    navigate("/boards/write");
  };

  const handleDetailClick = (id) => {
    navigate(`/boards/${id}`);
  };

  const handleSearchClick = () => {
    // setSearchKeyword(keyword);
    console.log(`검색어 : ${keyword}`);
    console.log(`검색된 게시글 : ${filteredPosts}`);
    // console.log("검색할 키워드", searchKeyword);
  };

  return (
    <Layout>
      <section>
        {/* 게시판 목록 페이지의 제목입니다. */}
        <h2>게시글 목록</h2>
        <p>전체 게시글 : {sortedPosts.length}개</p>
        <div>
          <input
            type="text"
            value={keyword}
            placeholder="제목을 검색해 주세요."
            onChange={(event) => {
              setKeyword(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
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
            {filteredPosts.length > 0 ? (
              currentPosts.map((post, index) => {
                return (
                  <tr key={post.id}>
                    {/* <td>{sortedPosts.length - index}</td> */}
                    <td>{filteredPosts.length - startIndex - index}</td>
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
              })
            ) : (
              <tr>
                <td colSpan={5}>표시된 게시글이 없습니다.</td>
              </tr>
            )}
          </tbody>
        </table>
        <div>
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => {
              setCurrentPage(currentPage - 1);
            }}
          >
            이전
          </button>

          {pageNumbers.map((pageNumber) => {
            return (
              <button
                type="button"
                key={pageNumber}
                disabled={currentPage === pageNumber}
                onClick={() => {
                  setCurrentPage(pageNumber);
                }}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            type="button"
            disabled={currentPage >= totalPages || totalPages === 0}
            onClick={() => {
              setCurrentPage(currentPage + 1);
            }}
          >
            다음
          </button>
        </div>
      </section>
    </Layout>
  );
}

export default BoardListPage;
