import { Link, Outlet } from "react-router";

export default function CourseLayout() {
  return (
    <div id="help-layout">
      <h1>Course</h1>

      <>
        <Link to={"create"}>New Course</Link>

        <Outlet />
      </>
    </div>
  );
}
