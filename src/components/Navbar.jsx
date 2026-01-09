import Wrapper from "./Wrapper";
import { useNewsContext } from "../context/NewsContext";

const Navbar = ({ className }) => {
  const { setNews, fetchNews } = useNewsContext();
  let timer = null;

  const searchNews = (e) => {
    const searchValue = e.target.value;
    if (!searchValue) return;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const data = await fetchNews(`/everything?q=${searchValue}`);
      setNews(data.articles);
    }, 2000);
  };

  return (
    <div className={`bg-base-200 ${className}`}>
      <Wrapper>
        <div className="navbar shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">NewsPulse</a>
          </div>
          <div className="flex gap-2">
            <input
              onChange={searchNews}
              type="text"
              placeholder="Search"
              className="input input-bordered w-24 md:w-auto"
            />
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Navbar;
