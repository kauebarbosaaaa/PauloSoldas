import { createBrowserRouter } from "react-router";
import Site, { type SitePage } from "./Site";

function page(name: SitePage) {
  return function Page() {
    return <Site page={name} />;
  };
}

const Home = page("home");
const About = page("about");
const Services = page("services");
const Work = page("work");
const Contact = page("contact");

export const router = createBrowserRouter([
  { path: "/", Component: Home },
  { path: "/quem-somos", Component: About },
  { path: "/servicos", Component: Services },
  { path: "/trabalhos", Component: Work },
  { path: "/contato", Component: Contact },
  { path: "*", Component: Home },
]);
