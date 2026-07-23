// 주소별 화면을 연결하기 위해 Router와Routes를 가져옵니다.
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

// 조금 전에 만든 게시글 목록 페이지를 가져옵니다
import BoardListPage from "./pages/BoardListPage";
import BoardWritePage from "./pages/BoardWritePage";
import BoardDetailPage from "./pages/BoardDetailPage";
import BoardEditPage from "./pages/BoardEditPage";

function App() {
  return (
    <Routes>
      {/* 브라우저 주소가 /boards일 때 
    BoardListPage 컴포넌트를 화면에 보여줍니다<div className="
    
    Spring MVC로 비교하면 다음과 비슷합니다.
    @GetMapping("/boards")
    public String list(){
    return "boardList";
    }
    */}
      <Route path="/" element={<Navigate to="/boards" replace />} />
      <Route path="/boards" element={<BoardListPage />} />
      <Route path="/boards/write" element={<BoardWritePage />} />
      <Route path="/boards/:id" element={<BoardDetailPage />} />
      <Route path="/boards/:id/edit" element={<BoardEditPage />} />
      <Route path="*" element={<Navigate to="/boards" replace />} />
    </Routes>
  );
}

export default App;
