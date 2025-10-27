import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Github, Download } from 'lucide-react';

const projectData: Record<string, any> = {
  '1': {
    title: 'E-Commerce Platform',
    description: 'A comprehensive full-stack e-commerce solution with integrated payment processing, inventory management, and admin dashboard.',
    fullDescription: `This e-commerce platform was built to provide a seamless shopping experience for users while offering powerful management tools for administrators.

Key Features:
- User authentication and authorization
- Product catalog with search and filtering
- Shopping cart and checkout process
- Stripe payment integration
- Order tracking system
- Admin dashboard for inventory management
- Real-time stock updates
- Email notifications

Technical Implementation:
The frontend was built using React with TypeScript for type safety. The backend uses Node.js with Express, and MongoDB for the database. Redis was implemented for caching frequently accessed data.

Challenges & Solutions:
One major challenge was handling concurrent inventory updates. This was solved by implementing optimistic locking and queue systems to prevent overselling.`,
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Stripe'],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    outcome: 'Successfully launched and handling 1000+ daily transactions with 99.9% uptime.',
  },
  '2': {
    title: 'AI Chat Application',
    description: 'Real-time chat application powered by OpenAI with intelligent responses and conversation context.',
    fullDescription: `An innovative chat application that leverages AI to provide intelligent, context-aware responses in real-time.

Key Features:
- Real-time messaging with WebSocket
- AI-powered responses using OpenAI GPT
- Conversation history and context management
- User authentication
- File sharing capabilities
- Emoji and reaction support
- Multi-device synchronization

Technical Implementation:
Built with Next.js for server-side rendering and optimal performance. WebSocket connections managed through Socket.io. PostgreSQL stores conversation history with full-text search capabilities.

Challenges & Solutions:
Managing conversation context while keeping API costs low was challenging. Implemented intelligent context pruning and caching strategies to optimize AI calls.`,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop',
    tech: ['Next.js', 'TypeScript', 'OpenAI', 'Socket.io', 'PostgreSQL', 'Prisma'],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    outcome: 'Deployed to production with 500+ active users and positive feedback on response quality.',
  },
  '3': {
    title: 'Task Management System',
    description: 'Collaborative task management platform with real-time updates and team coordination features.',
    fullDescription: `A comprehensive task management solution designed for teams to collaborate effectively.

Key Features:
- Task creation and assignment
- Real-time collaboration
- Kanban board visualization
- Task dependencies and subtasks
- Time tracking
- Team chat integration
- Notification system
- File attachments

Technical Implementation:
Vue.js 3 with Composition API for reactive UI. Firebase provides real-time database and authentication. Tailwind CSS for consistent styling.

Challenges & Solutions:
Ensuring real-time synchronization across multiple users was complex. Implemented optimistic updates with conflict resolution strategies.`,
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop',
    tech: ['Vue.js', 'Firebase', 'Tailwind CSS', 'Pinia'],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    outcome: 'Adopted by 3 companies with 200+ active users managing thousands of tasks.',
  },
  '4': {
    title: 'Analytics Dashboard',
    description: 'Interactive data visualization dashboard with real-time analytics and reporting capabilities.',
    fullDescription: `A powerful analytics platform for visualizing complex data sets with interactive charts and reports.

Key Features:
- Real-time data visualization
- Custom dashboard creation
- Multiple chart types (line, bar, pie, scatter)
- Data filtering and aggregation
- Export to PDF/Excel
- Scheduled reports
- API integration
- Role-based access control

Technical Implementation:
React with D3.js for advanced visualizations. Express backend with MySQL database. Implemented efficient data querying with indexed views.

Challenges & Solutions:
Rendering large datasets performantly required implementation of virtualization and progressive loading techniques.`,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    tech: ['React', 'D3.js', 'Express', 'MySQL', 'Chart.js'],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    outcome: 'Processing millions of data points daily with sub-second query response times.',
  },
};

export const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const project = id ? projectData[id] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-wide px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground">{project.description}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden border border-border shadow-2xl"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-[500px] object-cover"
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">{t('projects.description')}</h2>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  {project.fullDescription.split('\n\n').map((paragraph: string, index: number) => (
                    <p key={index} className="text-muted-foreground mb-4 whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border">
                <h3 className="text-xl font-bold mb-3">Outcome</h3>
                <p className="text-muted-foreground">{project.outcome}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-card p-6 rounded-2xl border border-border sticky top-24">
                <h3 className="text-xl font-bold mb-4">{t('projects.technologies')}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  <Button className="w-full" asChild>
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      {t('projects.demo')}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    {t('projects.downloadReport')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
