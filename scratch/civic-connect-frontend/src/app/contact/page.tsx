"use client";
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Textarea, Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/components";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Have questions or feedback? Get in touch with us—we’d love to hear from you.
                    </p>
                </div>

                {/* Contact Info + Form */}
                <div className="grid md:grid-cols-2 gap-8">

                    {/* Contact Info */}
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle>Get in Touch</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-3 text-gray-700">
                                <Mail className="w-5 h-5 text-primary" />
                                <span>support@CivicConnect.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700">
                                <Phone className="w-5 h-5 text-primary" />
                                <span>+92 123456789</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700">
                                <MapPin className="w-5 h-5 text-primary" />
                                <span>Karachi, Pakistan</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Form */}
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle>Send Us a Message</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <Input type="text" placeholder="Your Name" required />
                                <Input type="email" placeholder="Your Email" required />
                                <Textarea placeholder="Your Message" rows={4} required />
                                <Button className="w-full" type="submit">Submit</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* FAQ Section */}
                <div className="mt-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
                    <div className="w-full max-w-3xl mx-auto space-y-4">
                        <Accordion type="single" collapsible className="w-full">

                            <AccordionItem value="q1" className="border border-gray-200 rounded-lg px-4 mb-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                                <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:no-underline py-4">
                                    How can I create an account?
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-600 leading-relaxed font-medium">
                                    You can sign up using the registration page. Simply provide your email, set a password, and verify your account to get started.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="q2" className="border border-gray-200 rounded-lg px-4 mb-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                                <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:no-underline py-4">
                                    How can I volunteer?
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-600 leading-relaxed font-medium">
                                    Navigate to the volunteer section in your dashboard and fill out the application form. We are always looking for helping hands!
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="q3" className="border border-gray-200 rounded-lg px-4 mb-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                                <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:no-underline py-4">
                                    How do I reset my password?
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-600 leading-relaxed font-medium">
                                    Click on "Forgot Password" at the login screen. We will send a reset link directly to your registered email address.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="q4" className="border border-gray-200 rounded-lg px-4 mb-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                                <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:no-underline py-4">
                                    How do I contact support?
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-600 leading-relaxed font-medium">
                                    You can fill out the contact form on this page or email us directly at support@civicconnect.com.
                                </AccordionContent>
                            </AccordionItem>

                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    );
}
