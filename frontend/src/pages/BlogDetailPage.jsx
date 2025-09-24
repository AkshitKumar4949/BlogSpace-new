"use client"
import { Link, useParams } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Card } from "../components/ui/card"
import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark } from "lucide-react"
import { ThemeToggle } from "../components/ThemeToggle"

const mockBlogDetail = {
  id: 1,
  title: "Getting Started with Modern Web Development",
  content: `
    <p>Modern web development has evolved dramatically over the past few years. With the rise of frameworks like React, Vue, and Angular, developers now have powerful tools at their disposal to create dynamic, interactive web applications.</p>
    
    <h2>The Foundation: HTML, CSS, and JavaScript</h2>
    <p>Before diving into frameworks, it's crucial to have a solid understanding of the web's foundational technologies. HTML provides structure, CSS handles presentation, and JavaScript adds interactivity.</p>
    
    <h2>Modern Frameworks and Libraries</h2>
    <p>React has become one of the most popular choices for building user interfaces. Its component-based architecture makes it easy to build and maintain complex applications. Next.js takes React further by providing server-side rendering, routing, and other production-ready features out of the box.</p>
    
    <h2>Development Tools and Workflow</h2>
    <p>Modern development relies heavily on tools that improve productivity and code quality. Version control with Git, package managers like npm or yarn, and build tools like Webpack or Vite are essential parts of the modern developer's toolkit.</p>
    
    <h2>Best Practices</h2>
    <p>Writing clean, maintainable code is more important than ever. This includes following consistent coding standards, writing tests, and implementing proper error handling. Performance optimization and accessibility should also be considered from the beginning of any project.</p>
    
    <p>The web development landscape continues to evolve rapidly. Staying current with new technologies and best practices is essential for any developer looking to build modern, efficient web applications.</p>
  `,
  author: "John Doe",
  authorBio: "Full-stack developer with 8+ years of experience building web applications.",
  date: "2024-01-15",
  readTime: "5 min read",
  image: "/modern-web-development.png",
  tags: ["Web Development", "React", "Next.js", "JavaScript"],
  likes: 42,
  comments: 8,
}

const relatedPosts = [
  {
    id: 2,
    title: "The Art of Minimalist Design",
    author: "Jane Smith",
    date: "2024-01-12",
    readTime: "3 min read",
  },
  {
    id: 3,
    title: "Building Scalable Applications",
    author: "Mike Johnson",
    date: "2024-01-10",
    readTime: "7 min read",
  },
]

export default function BlogDetailPage() {
  const { id } = useParams()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link
                to="/"
                className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-semibold">BlogSpace</span>
              </Link>
            </div>
            <nav className="flex items-center gap-6">
              <Link to="/" className="text-foreground hover:text-muted-foreground transition-colors">
                Home
              </Link>
              <Link to="/create" className="text-foreground hover:text-muted-foreground transition-colors">
                Write
              </Link>
              <Link to="/profile" className="text-foreground hover:text-muted-foreground transition-colors">
                Profile
              </Link>
              <div className="w-px h-6 bg-border"></div>
              <ThemeToggle />
              <Link to="/auth/signin">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <article>
          <header className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <span>{mockBlogDetail.author}</span>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <span>{mockBlogDetail.date}</span>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <span>{mockBlogDetail.readTime}</span>
            </div>

            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">{mockBlogDetail.title}</h1>

            <div className="w-24 h-px bg-foreground mb-6"></div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {mockBlogDetail.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs border border-border rounded-full text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Featured Image */}
            <div className="aspect-video bg-muted overflow-hidden rounded-lg mb-8">
              <img
                src={mockBlogDetail.image || "/placeholder.svg"}
                alt={mockBlogDetail.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between py-4 border-y border-border mb-8">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>{mockBlogDetail.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{mockBlogDetail.comments}</span>
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <div
              className="text-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ __html: mockBlogDetail.content }}
            />
          </div>

          {/* Author Section */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xl font-semibold text-foreground">
                  {mockBlogDetail.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2">{mockBlogDetail.author}</h3>
                <p className="text-muted-foreground mb-4">{mockBlogDetail.authorBio}</p>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <section className="mt-16 pt-8 border-t border-border">
          <div className="flex items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Related Stories</h2>
            <div className="w-16 h-px bg-foreground ml-4"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {relatedPosts.map((post) => (
              <Card key={post.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
                <Link to={`/blog/${post.id}`}>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <span>{post.author}</span>
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      <span>{post.date}</span>
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors text-balance">
                      {post.title}
                    </h3>
                    <div className="w-8 h-px bg-border mt-3"></div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
