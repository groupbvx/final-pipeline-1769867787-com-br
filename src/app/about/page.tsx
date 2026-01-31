import { Metadata } from 'next';
import { Users, Target, Award, Heart } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Breadcrumb } from '@/components/blog/Breadcrumb';

export const metadata: Metadata = {
  title: 'About Us | TechFlow Hub',
  description: 'Learn about TechFlow Hub - your trusted source for technology insights, software reviews, and developer resources.',
};

const values = [
  {
    icon: Target,
    title: 'Accuracy',
    description: 'We prioritize factual, well-researched content backed by real-world testing and expert insights.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We build for developers and tech enthusiasts, creating content that truly helps our readers grow.',
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'Every article goes through rigorous editorial review to ensure the highest quality standards.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We\'re genuinely passionate about technology and committed to sharing that enthusiasm with you.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="container max-w-4xl">
        <Breadcrumb items={[{ label: 'About Us' }]} />

        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About TechFlow Hub
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Where Innovation Meets Simplicity
          </p>
        </header>

        {/* Mission */}
        <section className="mb-16">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted leading-relaxed">
              At TechFlow Hub, we believe technology should be accessible to everyone. Our mission is to provide clear, comprehensive, and practical insights that help developers, tech professionals, and enthusiasts navigate the ever-evolving world of technology.
            </p>
          </Card>
        </section>

        {/* What We Do */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">What We Cover</h2>
          <div className="prose prose-lg dark:prose-invert">
            <ul className="space-y-3 text-muted">
              <li><strong>Software Reviews:</strong> Honest, unbiased reviews of the tools developers use daily</li>
              <li><strong>Development Tutorials:</strong> Step-by-step guides for modern programming practices</li>
              <li><strong>AI & Machine Learning:</strong> The latest trends and implementation strategies</li>
              <li><strong>Cloud & DevOps:</strong> Best practices for infrastructure and deployment</li>
              <li><strong>Industry News:</strong> Breaking news and analysis from the tech world</li>
            </ul>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted text-sm">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">Join Our Community</h2>
          <Card className="p-8">
            <p className="text-muted mb-6">
              TechFlow Hub is more than a blog—it&apos;s a community of curious minds passionate about technology. Whether you&apos;re a seasoned developer or just starting your tech journey, you&apos;re welcome here.
            </p>
            <p className="text-muted">
              Subscribe to our newsletter to stay updated with the latest articles, tutorials, and tech insights delivered straight to your inbox.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
}
