'use client'

import React from "react"

import { useState, FormEvent } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Mail, Linkedin, Github, Phone } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <main className="bg-background text-foreground">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground">
            I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-secondary border border-border rounded-xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted-foreground transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted-foreground transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted-foreground transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Email */}
            <div className="bg-secondary border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Mail className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-foreground">Email</h3>
              </div>
              <a
                href="mailto:alihaiderur1415@gmail.com"
                className="text-muted-foreground hover:text-accent transition-colors break-all"
              >
                alihaiderur1415@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="bg-secondary border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Phone className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-foreground">Phone</h3>
              </div>
              <p className="text-muted-foreground">Available upon request</p>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Connect on Social</h3>
              <div className="space-y-2">
                <a
                  href="https://github.com/AliHaider1415"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-secondary border border-border rounded-lg hover:border-accent/50 hover:bg-secondary transition-all"
                >
                  <Github className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground hover:text-foreground">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ali-haider-a3a4151b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-secondary border border-border rounded-lg hover:border-accent/50 hover:bg-secondary transition-all"
                >
                  <Linkedin className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground hover:text-foreground">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-accent">Response Time:</span> 24-48 hours
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
