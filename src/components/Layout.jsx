/**
 * 여러 페이지에서 공통으로 사용할 화면 구조입니다.
 * JSP 프로젝트 생각하면
 * 공통 header.jsp 또는 layout.jsp와 비슷합니다
 */

function Layout({ children }) {
  return (
    <div>
      {/* 모든 페이지 위쪽에 공통으로 표시할 영역입니다. 
            나중에는 로고나 메뉴를 추가할 수 있습니다.
            지금은 게시판 이름만 출력합니다.
            */}
      <header>
        <h1>React Board</h1>
      </header>
      {/* 각 페이지의 실제 내용이 표시되는 영역입니다.
        children에는 Layout 태그 안에 작성한
        다른 컴포넌트나 HTML이 들어옵니다.
      */}
      <main>{children}</main>
    </div>
  );
}

export default Layout;
