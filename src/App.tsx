import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { posts } from "./data/seed";

function App() {
  return (
    <main>
      <Header />
      <Feed posts={posts} />
    </main>
  );
}

export default App;