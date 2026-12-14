import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { WhoToFollow } from "./components/WhoToFollow";
import { posts, users } from "./data/seed";

function App() {
  return (
    <Layout header={<Header />} sidebar={<WhoToFollow users={users} />}>
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;