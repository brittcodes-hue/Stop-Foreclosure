import { motion } from 'framer-motion';
import { ExternalLink, Phone, FileText, Shield, BookOpen } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { FORECLOSURE_RESOURCES, CONTACT_INFO, ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const categoryIcons: Record<string, typeof Shield> = {
  'Federal Resources': Shield,
  'Educational Guides': BookOpen,
  'Colorado Resources': FileText,
};

const categories = Array.from(new Set(FORECLOSURE_RESOURCES.map(r => r.category)));

export default function ForeclosureResources() {
  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.RESOURCES_1}
            alt="Legal documents and foreclosure prevention resources"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Trusted Resources
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore verified educational resources organized by category. Each link connects you to official government agencies, legal guidance, or local counseling services.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {categories.map((category, categoryIndex) => {
              const categoryResources = FORECLOSURE_RESOURCES.filter(r => r.category === category);
              const IconComponent = categoryIcons[category] || FileText;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-semibold">{category}</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {categoryResources.map((resource, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (index * 0.05) }}
                      >
                        <Card className="h-full hover:shadow-lg transition-all duration-200 hover:scale-[1.02] border-border/50">
                          <CardHeader>
                            <CardTitle className="text-xl flex items-start justify-between gap-2">
                              <span>{resource.title}</span>
                              <ExternalLink className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                            </CardTitle>
                            <CardDescription className="text-base">
                              {resource.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                            >
                              Visit Resource
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-4xl font-bold">Take the Next Step</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These resources are here to educate and empower you. Many offer free counseling services from HUD-approved professionals who can help you understand your options and negotiate with lenders.
            </p>
            <p className="text-lg font-medium">
              Don't wait—early action gives you more options. Reach out to a counselor today to discuss your situation in confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <a href="tel:1-877-601-4673" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Phone className="w-5 h-5" />
                  Colorado Foreclosure Hotline
                </Button>
              </a>
              <a
                href={CONTACT_INFO.EXTERNAL_LINKS.DEBT_HELP}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2">
                  Get Debt Help
                  <ExternalLink className="w-5 h-5" />
                </Button>
              </a>
            </div>

            <div className="pt-8 space-y-2">
              <p className="text-sm text-muted-foreground">
                All counseling services are free and confidential
              </p>
              <p className="text-sm text-muted-foreground">
                Colorado Foreclosure Hotline: <a href="tel:1-877-601-4673" className="text-primary hover:underline">1.877.601.HOPE (4673)</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <ContactForm title="Want to Chat About It?" />
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link to={ROUTE_PATHS.HOME}>
              <Button variant="outline" size="lg" className="gap-2">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}