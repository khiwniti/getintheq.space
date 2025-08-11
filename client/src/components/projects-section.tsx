import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GitHubStats {
  repos: number;
  followers: number;
  stars: number;
  commits: number;
}

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export function ProjectsSection() {
  const { data: projects, isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects/featured']
  });

  const { data: githubStats, isLoading: statsLoading } = useQuery<GitHubStats>({
    queryKey: ['/api/github/stats']
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Featured Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Showcasing innovative solutions that blend data science, AI, and software engineering
          </p>
        </motion.div>
        
        {projectsLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                <CardContent className="p-6">
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 animate-pulse" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse" />
                  <div className="flex gap-2 mb-4">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
                    ))}
                  </div>
                  <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects?.map((project) => (
              <motion.div key={project.id} variants={itemVariants}>
                <Card className="project-card glass-effect overflow-hidden shadow-lg hover:shadow-2xl group">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.imageUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"} 
                      alt={project.title} 
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <div className="flex space-x-2">
                        {project.githubUrl && (
                          <a 
                            href={project.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-primary transition-colors"
                            data-testid={`github-link-${project.id}`}
                          >
                            <i className="fab fa-github text-lg" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a 
                            href={project.demoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-accent transition-colors"
                            data-testid={`demo-link-${project.id}`}
                          >
                            <i className="fas fa-external-link-alt text-lg" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`tech-${tech.toLowerCase()}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-blue-600 text-white transition-all duration-300 transform hover:scale-105"
                      onClick={() => project.demoUrl ? window.open(project.demoUrl, '_blank') : null}
                      data-testid={`demo-button-${project.id}`}
                    >
                      View Live Demo
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
        
        {/* GitHub Stats */}
        <motion.div 
          className="glass-effect rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-6 gradient-text">GitHub Activity</h3>
          {statsLoading ? (
            <div className="grid md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-2 animate-pulse" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              <motion.div 
                className="p-4"
                whileHover={{ scale: 1.05 }}
                data-testid="github-repos"
              >
                <div className="text-3xl font-bold text-primary mb-2">{githubStats?.repos}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Repositories</div>
              </motion.div>
              <motion.div 
                className="p-4"
                whileHover={{ scale: 1.05 }}
                data-testid="github-commits"
              >
                <div className="text-3xl font-bold text-secondary mb-2">{githubStats?.commits}k</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Commits</div>
              </motion.div>
              <motion.div 
                className="p-4"
                whileHover={{ scale: 1.05 }}
                data-testid="github-stars"
              >
                <div className="text-3xl font-bold text-accent mb-2">{githubStats?.stars}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Stars Received</div>
              </motion.div>
              <motion.div 
                className="p-4"
                whileHover={{ scale: 1.05 }}
                data-testid="github-followers"
              >
                <div className="text-3xl font-bold text-primary mb-2">{githubStats?.followers}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Followers</div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
