import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface FAQsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function FAQs({ user, onNavigate, onLogout }: FAQsProps) {
  const faqs = [
    {
      question: "How do I verify accident vehicle condition?",
      answer: "Our expert team inspects all vehicles and provides detailed condition reports..."
    },
    {
      question: "What are seized asset auctions?",
      answer: "Seized asset auctions feature items confiscated by government agencies..."
    },
    {
      question: "How does the bidding process work?",
      answer: "Bidding is conducted in real-time with minimum increment requirements..."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="faqs" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Frequently Asked Questions</h1>
          <p className="text-gray-600">Find answers to common questions about AuctionsHub.</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}