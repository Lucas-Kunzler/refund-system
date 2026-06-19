import { Outlet } from "react-router";
import Header from "../components/header";
import Content from "../components/content";

export default function LayoutMain() {
  return (
    <div className="flex flex-col py-10 mx-auto px-22.5 gap-10 min-h-screen">
      <Header />
      <Content>
        <Outlet />
      </Content>
    </div>
  );
}
