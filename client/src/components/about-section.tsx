import { motion } from "framer-motion";
import { SkillBar } from "./skill-bar";

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Modern tech background" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About Me</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Passionate about leveraging AI and data science to solve real-world problems
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional developer" 
              className="rounded-2xl shadow-2xl w-full"
              data-testid="about-image"
            />
          </motion.div>
          
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-primary">Data & AI Solutions Engineer</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                With extensive experience at Tesco Lotus PLC and Freshair, I specialize in developing innovative data solutions and AI-powered applications that drive business value and operational efficiency.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <div className="text-2xl font-bold text-secondary">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                </div>
              </div>
            </div>
            
            <div className="glass-effect rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-secondary">Technical Skills</h3>
              <div className="space-y-4">
                <SkillBar 
                  name="Python & Data Science" 
                  level={95} 
                  gradient="bg-gradient-to-r from-primary to-accent" 
                  delay={0}
                />
                <SkillBar 
                  name="Machine Learning & AI" 
                  level={90} 
                  gradient="bg-gradient-to-r from-secondary to-primary" 
                  delay={0.2}
                />
                <SkillBar 
                  name="Cloud Platforms (AWS, Azure)" 
                  level={85} 
                  gradient="bg-gradient-to-r from-accent to-secondary" 
                  delay={0.4}
                />
                <SkillBar 
                  name="Data Engineering & ETL" 
                  level={88} 
                  gradient="bg-gradient-to-r from-primary to-secondary" 
                  delay={0.6}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
