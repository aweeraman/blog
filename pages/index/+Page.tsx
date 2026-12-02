import { useState, useEffect } from 'react';
import { getAllPosts, paginatePosts, filterPosts, getFeaturedPosts } from '../../src/utils/posts';
import { PostList } from '../../src/components/PostList';
import { FeaturedPosts } from '../../src/components/FeaturedPosts';
import { HeroSection } from '../../src/components/HeroSection';
import { BottomCTA } from '../../src/components/BottomCTA';
import { Header } from '../../src/components/Header';
import { Footer } from '../../src/components/Footer';
import { POSTS_PER_PAGE } from '../../src/config';

export default function Page() {
  const [searchQuery, setSearchQuery] = useState('');

  // Update document title on client-side navigation
  useEffect(() => {
    document.title = 'Anuradha Weeraman - Technologist · Architect · Founder';
  }, []);
  const currentPage = 1;

  // Get all posts and filter based on search query
  const allPosts = getAllPosts();
  const filteredPosts = filterPosts(allPosts, searchQuery);
  const { posts, totalPages } = paginatePosts(filteredPosts, currentPage, POSTS_PER_PAGE);

  // Get featured posts (only show on first page and when not searching)
  const featuredPosts = !searchQuery ? getFeaturedPosts() : [];
  const visiblePosts = !searchQuery
    ? posts.filter((post) => !featuredPosts.some((featured) => featured.slug === post.slug))
    : posts;

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-theme-bg-primary flex flex-col">
      <Header searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      <main className="page-enter mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        {searchQuery && (
          <div className="mb-6 text-sm text-theme-text-tertiary">
            {filteredPosts.length === 0 ? (
              <p>No posts found for "{searchQuery}"</p>
            ) : (
              <p>Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} for "{searchQuery}"</p>
            )}
          </div>
        )}

        {!searchQuery && <HeroSection />}

        <div id="writing">
          {featuredPosts.length > 0 && <FeaturedPosts posts={featuredPosts} />}

          <PostList posts={visiblePosts} currentPage={currentPage} totalPages={totalPages} />
        </div>

        {!searchQuery && (
          <section className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-theme-border-primary bg-theme-bg-secondary/40 px-6 py-7 sm:mt-16 sm:flex-row sm:items-center sm:px-8">
            <p className="font-editorial text-lg leading-relaxed text-theme-text-primary sm:text-xl">
              I write occasionally on AI, architecture and building things. Get the next one in your inbox.
            </p>
            <a
              href="https://newsletter.anuradha.dev/subscription/form"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-shrink-0 items-center justify-center rounded-full border border-theme-accent-primary/50 px-5 py-2.5 text-sm font-semibold text-theme-accent-hover transition-colors hover:border-theme-accent-hover hover:bg-theme-accent-primary/10"
            >
              Join the newsletter
            </a>
          </section>
        )}
      </main>

      <BottomCTA />

      <Footer />
    </div>
  );
}
