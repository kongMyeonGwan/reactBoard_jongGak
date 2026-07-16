import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// React에서 브라우저 주소를 사용할 수 있게 해주는 기능입니다.
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* App을 BrowerRouter로 감싸야
    App.jsx에서 Route와 Routes를 사용할 수 있습니다. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
