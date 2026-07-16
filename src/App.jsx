// 주소별 화면을 연결하기 위해 Router와Routes를 가져옵니다.
import { Route, Router, Routes } from "react-router-dom";
import "./App.css";

// 조금 전에 만든 게시글 목록 페이지를 가져옵니다
import BoardListPage from "./pages/BoardListPage";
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

      <Route path="/boards" element={<BoardListPage />} />
    </Routes>
  );
}

export default App;
