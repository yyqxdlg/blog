const rawNotes = [
  {
    id: 1,
    slug: 'building-a-consistent-learning-system',
    title: 'Building a consistent learning system',
    date: '2026-03-24',
    category: 'Learning Systems',
    tags: ['planning', 'habits', 'workflow'],
    excerpt:
      'A simple structure for turning scattered study sessions into a repeatable system you can actually maintain.',
    sections: [
      {
        heading: 'Why systems matter more than motivation',
        paragraphs: [
          'Motivation is useful for starting, but systems are what make learning sustainable across busy weeks.',
          'A small weekly structure helps you keep momentum even when your energy and available time change.'
        ]
      },
      {
        heading: 'A simple weekly loop',
        paragraphs: [
          'Pick one main topic, one practice task, and one short reflection prompt for the week.',
          'At the end of the week, keep the useful parts and remove anything that felt too heavy to maintain.'
        ],
        list: [
          'Choose one focus topic',
          'Schedule one output task',
          'Write one short review note'
        ]
      },
      {
        heading: 'What to publish on the blog',
        paragraphs: [
          'Your blog does not need only polished tutorials. Short notes, learning logs, and project reflections are all valuable.',
          'Over time, these entries become a visible record of how your thinking and skills evolve.'
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'frontend-state-management-notes',
    title: 'Frontend state management notes',
    date: '2026-03-22',
    category: 'Frontend',
    tags: ['vue', 'state', 'architecture'],
    excerpt:
      'A compact set of notes on when local state is enough, when shared state helps, and how to avoid over-engineering.',
    sections: [
      {
        heading: 'Start with the smallest possible state',
        paragraphs: [
          'Many interfaces work perfectly well with local component state and a few props.',
          'Introduce global state only after you can clearly describe the pain caused by the current structure.'
        ]
      },
      {
        heading: 'Share state intentionally',
        paragraphs: [
          'When multiple pages depend on the same data, centralizing access can reduce duplication and improve consistency.',
          'The goal is not to make everything global. The goal is to keep data flow easy to reason about.'
        ]
      },
      {
        heading: 'Turn notes into examples',
        paragraphs: [
          'As your blog grows, link technical notes to small demos or mini projects so your writing and portfolio reinforce each other.'
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'reading-notes-for-clean-api-design',
    title: 'Reading notes for clean API design',
    date: '2026-03-20',
    category: 'Reading Notes',
    tags: ['backend', 'api', 'design'],
    excerpt:
      'A reading note template that helps capture principles, examples, and follow-up experiments from technical books or articles.',
    sections: [
      {
        heading: 'Capture principles, not only quotes',
        paragraphs: [
          'The most useful reading notes usually summarize a concept in your own words and then connect it to something you have built.',
          'This makes the note much easier to revisit later than a page full of copied highlights.'
        ]
      },
      {
        heading: 'Add one experiment',
        paragraphs: [
          'Every strong reading note suggests a next step: refactor a route, rename an endpoint, or sketch a better resource model.',
          'Even a tiny experiment makes the reading note feel more alive and practical.'
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'shipping-small-ai-projects',
    title: 'Shipping small AI projects without getting stuck',
    date: '2026-03-18',
    category: 'AI / LLM',
    tags: ['ai', 'llm', 'product'],
    excerpt:
      'A note on choosing smaller scopes, keeping prompts testable, and turning experiments into portfolio-ready work.',
    sections: [
      {
        heading: 'Choose a narrow problem first',
        paragraphs: [
          'Small AI projects become easier to finish when they focus on one clear user action, such as summarizing notes or organizing data.',
          'A narrow problem also gives you a cleaner way to evaluate whether the project is actually helping.'
        ]
      },
      {
        heading: 'Log what changed',
        paragraphs: [
          'Keep short notes about prompt adjustments, model choices, and evaluation examples.',
          'Those notes later become excellent material for a project case study or learning post.'
        ]
      },
      {
        heading: 'Package the result well',
        paragraphs: [
          'A finished project page should explain the problem, your approach, your trade-offs, and what you learned.'
        ]
      }
    ]
  },
  {
    id: 5,
    slug: 'dev-tools-i-actually-use',
    title: 'Dev tools I actually use every week',
    date: '2026-03-15',
    category: 'Dev Tools',
    tags: ['tools', 'workflow', 'productivity'],
    excerpt:
      'A practical list of the small tools and habits that make daily coding, note-taking, and publishing smoother.',
    sections: [
      {
        heading: 'Pick tools that reduce friction',
        paragraphs: [
          'A tool is useful when it makes writing, coding, or reviewing easier, not when it adds another layer of setup.',
          'The best tool stacks often look simple from the outside.'
        ]
      },
      {
        heading: 'Document your own defaults',
        paragraphs: [
          'When you find a setup that works, write it down. Future you will appreciate having a starting point instead of rebuilding everything from memory.'
        ]
      }
    ]
  },
  {
    id: 6,
    slug: 'project-log-redesigning-my-blog-home',
    title: 'Project log: redesigning my blog home',
    date: '2026-03-12',
    category: 'Project Logs',
    tags: ['design', 'blog', 'iteration'],
    excerpt:
      'A short build log on moving from a basic blog layout to a homepage that can support both notes and projects.',
    sections: [
      {
        heading: 'What felt missing before',
        paragraphs: [
          'The earlier version looked functional, but it did not clearly show categories, featured work, or where to start reading.',
          'That made the site feel more like a demo than a personal knowledge space.'
        ]
      },
      {
        heading: 'What improved after restructuring',
        paragraphs: [
          'Adding a stronger homepage hierarchy immediately made the site easier to understand.',
          'Readers can now browse notes, jump into projects, and see the broader shape of the site much faster.'
        ]
      }
    ]
  }
]

const rawProjects = [
  {
    id: 1,
    slug: 'study-notes-dashboard',
    title: 'Study Notes Dashboard',
    year: '2026',
    category: 'Web App',
    featured: true,
    stack: ['Vue 3', 'Vite', 'Pinia', 'Chart UI'],
    summary:
      'A personal dashboard for organizing learning notes, weekly goals, and progress snapshots in one interface.',
    links: {
      github: 'https://github.com/yourname/study-notes-dashboard',
      demo: 'https://your-demo-link.example.com'
    },
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This project combines note capture, progress tracking, and category-based browsing in a single dashboard.',
          'The goal was to make learning logs easier to revisit and turn into public notes later.'
        ]
      },
      {
        heading: 'Key features',
        paragraphs: [
          'The app includes note grouping, progress cards, and weekly review views so study activity feels easier to navigate.'
        ],
        list: ['Category filters', 'Weekly review cards', 'Simple visual summaries']
      },
      {
        heading: 'What I learned',
        paragraphs: [
          'The biggest lesson was that even small personal tools feel more valuable when the information architecture is clear from the beginning.'
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'portfolio-case-study-site',
    title: 'Portfolio Case Study Site',
    year: '2025',
    category: 'Portfolio',
    featured: true,
    stack: ['Vue 3', 'Router', 'Responsive CSS'],
    summary:
      'A portfolio website focused on showing project context, decisions, and lessons instead of only screenshots.',
    links: {
      github: 'https://github.com/yourname/portfolio-case-study-site',
      demo: 'https://your-demo-link.example.com'
    },
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'The site was designed to present projects as case studies, with more room for trade-offs, process notes, and outcomes.'
        ]
      },
      {
        heading: 'Design direction',
        paragraphs: [
          'The layout favors readability, spacing, and sections over flashy interaction so the work stays the focus.'
        ]
      },
      {
        heading: 'What I learned',
        paragraphs: [
          'Writing clearly about why I made certain choices was as important as the UI itself.'
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'mini-llm-playground',
    title: 'Mini LLM Playground',
    year: '2025',
    category: 'AI Tool',
    featured: false,
    stack: ['Vue', 'Node', 'Prompt Testing'],
    summary:
      'A small interface for trying prompts, comparing outputs, and saving useful patterns during experiments.',
    links: {
      github: 'https://github.com/yourname/mini-llm-playground',
      demo: 'https://your-demo-link.example.com'
    },
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This project started as a lightweight way to compare prompt variations without relying on scattered notes.'
        ]
      },
      {
        heading: 'Workflow',
        paragraphs: [
          'The main value came from logging inputs, outputs, and observations in a consistent structure.'
        ]
      },
      {
        heading: 'What I learned',
        paragraphs: [
          'A simple feedback loop beats a complex interface when the goal is frequent experimentation.'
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
    .replace(/[^\w-]/g, '')
}

function withAnchors(items) {
  return items.map((item) => ({
    ...item,
    sections: item.sections.map((section) => ({
      ...section,
      anchor: toAnchor(section.heading)
    }))
  }))
}

export const notes = withAnchors(rawNotes).sort((a, b) => new Date(b.date) - new Date(a.date))

export const projects = withAnchors(rawProjects)

export const noteCategories = Array.from(
  notes.reduce((map, note) => {
    map.set(note.category, (map.get(note.category) || 0) + 1)
    return map
  }, new Map())
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'))

export const featuredProjects = projects.filter((project) => project.featured)

export function getNoteBySlug(slug) {
  return notes.find((note) => note.slug === slug)
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
