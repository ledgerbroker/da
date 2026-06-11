'use client'

import { useState } from 'react'

export default function FooterSection() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  const faqs = [
    {
      id: 1,
      question: "What is yourname.gg?",
      answer: "yourname.gg is a free link-in-bio platform that lets you create a personalized profile page with everything about you - projects, socials, music, and more."
    },
    {
      id: 2,
      question: "Is it really free?",
      answer: "Yes! yourname.gg is completely free to use. You can create a profile and use all basic features without paying anything."
    },
    {
      id: 3,
      question: "What do I get with Premium?",
      answer: "Premium gives you a custom domain, advanced analytics, priority support, and access to exclusive widgets and customization options."
    },
    {
      id: 4,
      question: "Can I use my own domain?",
      answer: "Yes! With Premium, you can connect your own custom domain. Premium users get this feature plus many others."
    },
  ]

  return (
    <div className="space-y-24">
      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground">
            Questions? We&apos;ve got answers.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <button
              key={faq.id}
              onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
              className="w-full text-left p-6 rounded border border-border hover:border-border/60 transition-colors group"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {faq.question}
                </h3>
                <span className={`text-primary flex-shrink-0 transition-transform ${expandedFAQ === faq.id ? 'rotate-180' : ''}`}>
                  ↓
                </span>
              </div>
              {expandedFAQ === faq.id && (
                <p className="text-muted-foreground text-sm mt-4">{faq.answer}</p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-24 border-t border-border space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <a href="/" className="text-xl font-bold text-foreground hover:opacity-80 transition-opacity">
              yourname.gg
            </a>
            <p className="text-sm text-muted-foreground mt-3">
              One link for everything you do.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Status</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2024 yourname.gg. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.529 2.341 1.547 2.914 1.18.092-.916.35-1.546.636-1.903-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.268.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.19 20 14.441 20 10.017 20 4.484 15.522 0 10 0z" />
              </svg>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.07c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.16.09 2.45.13v2.84h-1.68c-1.32 0-1.57.63-1.57 1.55v2.03h3.13l-.41 3.54h-2.72V20" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
