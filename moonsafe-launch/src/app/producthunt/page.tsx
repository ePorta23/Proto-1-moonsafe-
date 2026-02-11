'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Moon, ArrowRight, Gift, Users, Zap, Heart } from 'lucide-react'
import { ProductHuntBadge } from '@/components/ProductHuntBadge'

export default function ProductHuntPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })
  const [upvotes, setUpvotes] = useState(247) // Actualizar manualmente o con API
  
  // Countdown hasta fin del día (para urgencia)
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const endOfDay = new Date()
      endOfDay.setHours(23, 59, 59, 999)
      
      const diff = endOfDay.getTime() - now.getTime()
      
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      }
    }
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Header */}
      <nav className="py-6 px-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Moon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MoonSafe</span>
          </Link>
          <Link 
            href="/dashboard"
            className="text-primary-600 font-medium hover:text-primary-700"
          >
            Go to App →
          </Link>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6">
            <span className="animate-pulse mr-2">🔴</span>
            LIVE on Product Hunt
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We're launching today! 🚀
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Help us reach #1 Product of the Day and get exclusive rewards. 
            Every upvote counts!
          </p>
          
          {/* Product Hunt Badge */}
          <div className="flex justify-center mb-8">
            <ProductHuntBadge size="medium" theme="light" />
          </div>
          
          {/* Main CTA */}
          <a 
            href="https://www.producthunt.com/posts/moonsafe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#ff6154] hover:bg-[#ff4941] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
          >
            <span className="text-2xl">🐱</span>
            Upvote on Product Hunt
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 animate-slide-up animate-stagger-1">
            <div className="text-3xl font-bold text-primary-500 mb-1">{upvotes}+</div>
            <div className="text-gray-500 text-sm">Upvotes</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 animate-slide-up animate-stagger-2">
            <div className="text-3xl font-bold text-gray-900 mb-1">Top 5</div>
            <div className="text-gray-500 text-sm">Current Rank</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 animate-slide-up animate-stagger-3">
            <div className="text-3xl font-bold text-orange-500 mb-1">
              {timeLeft.hours}h {timeLeft.minutes}m
            </div>
            <div className="text-gray-500 text-sm">Time Left</div>
          </div>
        </div>
        
        {/* Rewards */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 text-white mb-12 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <Gift className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Exclusive Launch Rewards</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl mb-2">🎁</div>
              <div className="font-semibold mb-1">1 Month FREE</div>
              <div className="text-primary-100 text-sm">Degen plan ($29 value) for all voters</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl mb-2">💬</div>
              <div className="font-semibold mb-1">Private Discord</div>
              <div className="text-primary-100 text-sm">Access to exclusive trading signals</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold mb-1">Early Features</div>
              <div className="text-primary-100 text-sm">Be first to test new tools</div>
            </div>
          </div>
          
          <div className="mt-6 text-center text-primary-100 text-sm">
            * Claim rewards by signing up with the same email you use on Product Hunt
          </div>
        </div>
        
        {/* How to Support */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How to Support Us
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-600">1</div>
              <div>
                <div className="font-semibold text-gray-900">Upvote on Product Hunt</div>
                <div className="text-gray-600 text-sm">Click the button above and hit the upvote arrow</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-600">2</div>
              <div>
                <div className="font-semibold text-gray-900">Leave a Comment</div>
                <div className="text-gray-600 text-sm">Tell us what feature you want most (boosts visibility!)</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-600">3</div>
              <div>
                <div className="font-semibold text-gray-900">Share with Friends</div>
                <div className="text-gray-600 text-sm">Tweet, post on LinkedIn, send to your trading group</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Social Share */}
        <div className="text-center mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Share the Launch</h3>
          <div className="flex justify-center gap-4">
            <a 
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("🌙 Just found @MoonSafeApp - it tells you exactly when to sell memecoins and detects rugs before you buy. Live on Product Hunt today!\n\n")}&url=${encodeURIComponent("https://www.producthunt.com/posts/moonsafe")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              Tweet
            </a>
            <a 
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://www.producthunt.com/posts/moonsafe")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#0077b5] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#006699] transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>
        </div>
        
        {/* Thank You */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-gray-500">
            <Heart className="w-5 h-5 text-red-500" />
            <span>Thank you for your support!</span>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        <Link href="/" className="hover:text-gray-700">← Back to MoonSafe</Link>
      </footer>
    </div>
  )
}
