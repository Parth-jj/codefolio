/**
 * Seed script — creates demo1 (minimalist) and demo2 (cyberpunk) showcase profiles.
 * Run with: npm run seed
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');

const DEMO_USERS = [
  {
    username: 'demo1',
    email: 'demo1@codefolio.dev',
    passwordHash: 'Demo@1234',
    isPro: true,
    portfolio: {
      templateId: 'minimalist',
      profile: {
        name: 'Alex Chen',
        role: 'Frontend Engineer',
        bio: 'I build delightful, accessible interfaces with React and TypeScript. Passionate about design systems, performance, and the open web.',
        avatarUrl: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Alex',
        resumeUrl: '#',
        socials: {
          github: 'https://github.com/demo1',
          linkedin: 'https://linkedin.com/in/demo1',
          twitter: 'https://twitter.com/demo1',
          email: 'demo1@codefolio.dev',
        },
      },
      projects: [
        {
          title: 'DesignKit',
          description: 'A component library built with React + Storybook, used by 3 internal teams. Reduced UI development time by 40%.',
          techStack: ['React', 'TypeScript', 'Storybook', 'Styled Components'],
          repoLink: 'https://github.com/demo1/designkit',
          liveLink: 'https://designkit.demo',
          screenshot: '',
        },
        {
          title: 'Performance Dashboard',
          description: 'Real-time web vitals monitoring dashboard using the Performance Observer API and WebSockets.',
          techStack: ['Next.js', 'Socket.IO', 'Chart.js', 'PostgreSQL'],
          repoLink: 'https://github.com/demo1/perf-dash',
          liveLink: '',
          screenshot: '',
        },
      ],
      skills: {
        frontend: ['React', 'TypeScript', 'Next.js', 'CSS Modules', 'Figma'],
        backend: ['Node.js', 'GraphQL', 'REST APIs'],
        devops: ['Vercel', 'GitHub Actions'],
        other: ['Accessibility (a11y)', 'Web Performance'],
      },
    },
  },
  {
    username: 'demo2',
    email: 'demo2@codefolio.dev',
    passwordHash: 'Demo@1234',
    isPro: true,
    portfolio: {
      templateId: 'cyberpunk',
      profile: {
        name: 'Zara Khan',
        role: 'Full Stack Engineer & AI Enthusiast',
        bio: 'Engineering distributed systems by day, building AI tools by night. I ship fast, break fewer things, and write clean code.',
        avatarUrl: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Zara',
        resumeUrl: '#',
        socials: {
          github: 'https://github.com/demo2',
          linkedin: 'https://linkedin.com/in/demo2',
          twitter: 'https://twitter.com/demo2',
          email: 'demo2@codefolio.dev',
        },
      },
      projects: [
        {
          title: 'NeuralSearch',
          description: 'Semantic search engine over internal documents using OpenAI embeddings + Pinecone vector DB. Handles 10K+ queries/day.',
          techStack: ['Python', 'FastAPI', 'OpenAI', 'Pinecone', 'React'],
          repoLink: 'https://github.com/demo2/neuralsearch',
          liveLink: 'https://neuralsearch.demo',
          screenshot: '',
        },
        {
          title: 'MicroChat',
          description: 'End-to-end encrypted real-time messaging microservice with WebRTC voice calls, Redis pub/sub, and Kubernetes scaling.',
          techStack: ['Node.js', 'Socket.IO', 'WebRTC', 'Redis', 'Docker', 'K8s'],
          repoLink: 'https://github.com/demo2/microchat',
          liveLink: '',
          screenshot: '',
        },
      ],
      skills: {
        frontend: ['React', 'TypeScript', 'Vite'],
        backend: ['Python', 'Node.js', 'FastAPI', 'Express.js', 'PostgreSQL', 'MongoDB'],
        devops: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Nginx'],
        other: ['OpenAI API', 'LangChain', 'Pinecone', 'Redis'],
      },
    },
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    for (const demo of DEMO_USERS) {
      const exists = await User.findOne({ username: demo.username });
      if (exists) {
        console.log(`⚠️  User "${demo.username}" already exists — skipping`);
        continue;
      }
      const user = new User(demo);
      await user.save();
      console.log(`✅ Created demo user: /${demo.username} (template: ${demo.portfolio.templateId})`);
    }

    console.log('\n🎉 Seed complete!');
    console.log('   Visit: http://localhost:5173/demo1  (Minimalist)');
    console.log('   Visit: http://localhost:5173/demo2  (Cyberpunk)');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    mongoose.disconnect();
  }
}

seed();
