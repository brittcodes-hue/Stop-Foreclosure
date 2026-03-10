import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_INFO, TESTIMONIALS } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Reviews() {
  const allReviews = [
    ...TESTIMONIALS,
    {
      name: "David K.",
      location: "Lakewood, CO",
      quote: "The resources provided were invaluable. I learned about programs I didn't know existed and got connected with a counselor who truly cared.",
      rating: 5,
    },
    {
      name: "Patricia H.",
      location: "Thornton, CO",
      quote: "Fast, professional, and caring. They took the time to explain everything and made sure I understood all my options before making any decisions.",
      rating: 5,
    },
    {
      name: "Robert T.",
      location: "Westminster, CO",
      quote: "I was skeptical at first, but the free consultation was genuinely helpful. No pressure, just honest guidance and support when I needed it most.",
      rating: 5,
    },
    {
      name: "Lisa W.",
      location: "Centennial, CO",
      quote: "The team's knowledge of Colorado foreclosure laws and local resources made all the difference. They helped me navigate a very difficult situation.",
      rating: 5,
    },
    {
      name: "James P.",
      location: "Arvada, CO",
      quote: "Professional service from start to finish. They connected me with the right people and resources to get my finances back on track.",
      rating: 5,
    },
    {
      name: "Maria G.",
      location: "Boulder, CO",
      quote: "I can't thank them enough for their help. The educational resources and counselor referral saved my family's home. Truly life-changing.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.FAMILY_HOME_2}
            alt="Happy family in their preserved home"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Client Success Stories
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real homeowners sharing their experiences with our foreclosure prevention resources and support services
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Hundreds of Homes Helped
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to providing verified resources and connecting homeowners with trusted professionals has helped countless families preserve their homes and financial dignity.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {allReviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-primary text-primary"
                        />
                      ))}
                    </div>

                    <Quote className="w-8 h-8 text-primary/20 mb-3" />

                    <p className="text-foreground mb-4 leading-relaxed">
                      {review.quote}
                    </p>

                    <div className="border-t pt-4">
                      <p className="font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {review.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See More Reviews
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Read additional testimonials and success stories from homeowners we've helped across Colorado.
            </p>
            <Button
              size="lg"
              asChild
              className="hover:scale-[1.02] transition-all duration-200"
            >
              <a
                href={CONTACT_INFO.EXTERNAL_LINKS.REVIEWS}
                target="_blank"
                rel="noopener noreferrer"
              >
                View All Reviews
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Share Your Experience
              </h2>
              <p className="text-lg text-muted-foreground">
                Have questions or want to share your story? We're here to help.
              </p>
            </div>

            <ContactForm
              title="Get in Touch"
              className="bg-card shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Take the Next Step?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Get your free consultation today and explore your options with confidence.
            </p>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="hover:scale-[1.02] transition-all duration-200"
            >
              <a href={`tel:${CONTACT_INFO.PHONE}`}>
                Call {CONTACT_INFO.PHONE_DISPLAY}
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
