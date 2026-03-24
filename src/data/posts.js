const rawPosts = [
  {
    id: 1,
    slug: 'hello-vue-blog',
    title: '你好，Vue Blog',
    date: '2026-03-24',
    category: '开始写作',
    excerpt: '这是你的第一篇文章。你可以直接改这里的数据，快速把博客换成你自己的内容。',
    sections: [
      {
        heading: '这个模板有什么',
        paragraphs: [
          '它是一个基础博客骨架，已经包含首页、文章列表、文章详情、关于页和 GitHub Pages 部署工作流。',
          '你现在只需要修改文章数据、站点标题和关于页文案，就能变成自己的博客。'
        ]
      },
      {
        heading: '现在的页面结构',
        paragraphs: [
          '新版列表页会更像真正的博客索引：左边是分类，中央是文章，右边是站点目录。',
          '文章详情页也加了目录锚点，阅读时会更有层次。'
        ]
      },
      {
        heading: '适合谁',
        paragraphs: [
          '适合刚开始用 Vue 3 搭个人博客、作品集或者知识记录站的人。',
          '你可以先把它当成博客，后面再慢慢加标签、搜索、Markdown、评论和 RSS。'
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'how-to-edit-posts',
    title: '如何修改文章内容',
    date: '2026-03-24',
    category: '使用说明',
    excerpt: '文章内容现在放在一个简单的 posts.js 文件里，先求上手快，后面再升级。',
    sections: [
      {
        heading: '最简单的改法',
        paragraphs: [
          '打开 src/data/posts.js，你会看到一个 posts 数组。每一项就是一篇文章。',
          '改 title、date、excerpt 和 sections，就能立即生成自己的文章页面。'
        ]
      },
      {
        heading: '分类怎么改',
        paragraphs: [
          '每篇文章都带一个 category 字段。列表页的分类栏就是根据这些字段自动统计出来的。',
          '你只要改 category 名字，侧边栏和计数就会一起更新。'
        ]
      },
      {
        heading: '后续怎么升级',
        paragraphs: [
          '等你写得多了，可以再把文章改成 Markdown 文件，或者接一个 headless CMS。'
        ],
        list: ['先保持简单，能发文最重要', '文章多了再考虑自动化', '样式稳定后再加更多功能']
      }
    ]
  },
  {
    id: 3,
    slug: 'deploy-to-github-pages',
    title: '如何部署到 GitHub Pages',
    date: '2026-03-24',
    category: '部署',
    excerpt: '仓库里已经带了 GitHub Actions 工作流。推到 main 分支后，就可以部署到 GitHub Pages。',
    sections: [
      {
        heading: '你要做的事',
        paragraphs: [
          '把这个项目推到 GitHub 仓库，进入仓库设置里的 Pages，选择用 GitHub Actions 发布。',
          '之后每次 push 到 main，GitHub 都会自动构建和发布。'
        ]
      },
      {
        heading: '为什么这里没用复杂配置',
        paragraphs: [
          '这个模板默认尽量减少部署坑点，适合作为第一版博客。',
          '等你以后想换主题、接文章系统或者做 SEO，再逐步扩展就行。'
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'writing-structure-notes',
    title: '让博客更有目录感的几个小技巧',
    date: '2026-03-24',
    category: '设计',
    excerpt: '真正有“博客感”的页面，通常不是靠花哨，而是靠信息层级清楚。',
    sections: [
      {
        heading: '先分区，再摆内容',
        paragraphs: [
          '首页或文章页最好能看出明确分区，例如分类、文章流、目录、归档。',
          '只要层级清楚，即使样式很素，也会比纯卡片网格更像博客。'
        ]
      },
      {
        heading: '目录锚点很好用',
        paragraphs: [
          '长文章最好给每个小节加标题，并在右边放一个目录。',
          '这样读者能快速跳转，也会让页面显得更完整。'
        ]
      }
    ]
  }
]

function toAnchor(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u4e00-\u9fa5-]/g, '')
}

export const posts = rawPosts
  .map((post) => ({
    ...post,
    sections: post.sections.map((section) => ({
      ...section,
      anchor: toAnchor(section.heading)
    }))
  }))
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export const categories = Array.from(
  posts.reduce((map, post) => {
    map.set(post.category, (map.get(post.category) || 0) + 1)
    return map
  }, new Map())
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug)
}
