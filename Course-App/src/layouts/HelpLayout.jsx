import { NavLink, Outlet } from "react-router";

export default function HelpLayout() {
  return (
    <div id="help-layout">
      <h1>Help Layout</h1>

      <>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
          dolorum totam, dolores quaerat minima explicabo. Et rerum laborum
          incidunt cumque doloribus ratione ea error, similique ducimus vel
          voluptatem deleniti excepturi?
        </p>
        <nav>
          <NavLink to={"contact"} end>
            Help
          </NavLink>
          <NavLink to={"faq"}>FAQ</NavLink>
        </nav>
        <Outlet />
      </>
    </div>
  );
}
