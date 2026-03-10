import { motion } from "framer-motion";
import { Phone, Mail, ExternalLink } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FAQ_DATA, CONTACT_INFO } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="hero-background">
          <img
            src={IMAGES.CONSULTATION_2}
            alt="Professional consultation meeting"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hero-overlay" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about foreclosure prevention, your rights, and available resources
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Get the Answers You Need
              </h2>
              <p className="text-lg text-muted-foreground">
                We've compiled answers to the most common questions about foreclosure prevention. Each answer includes links to verified sources for additional information.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {FAQ_DATA.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="border border-border rounded-lg px-6 bg-card hover:shadow-lg transition-all duration-200"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-6">
                      <span className="text-lg font-semibold text-foreground pr-4">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {faq.answer}
                      </p>
                      <a
                        href={faq.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Source
                      </a>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Still Have Questions?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're here to help. Reach out for a free, confidential consultation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all duration-200 hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Call Us</h3>
                  <a
                    href={`tel:${CONTACT_INFO.PHONE}`}
                    className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
                  >
                    {CONTACT_INFO.PHONE_DISPLAY}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">Available for free consultations</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-all duration-200 hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">Email Us</h3>
                  <a
                    href={`mailto:${CONTACT_INFO.EMAIL}`}
                    className="text-lg font-semibold text-secondary hover:text-secondary/80 transition-colors break-all"
                  >
                    {CONTACT_INFO.EMAIL}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">We'll respond within 24 hours</p>
                </CardContent>
              </Card>
            </div>

            <ContactForm title="Want to Chat About It?" />
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Remember: You're Not Alone
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Thousands of homeowners face foreclosure each year. With the right guidance and resources, many are able to keep their homes or find dignified alternatives. Don't wait—early action gives you more options.
            </p>
            <p className="text-base text-muted-foreground">
              All counseling services referenced on this site are free and confidential. Take the first step today.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
